import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const MonitorTypesSchema = Schema.Literals([
  'all',
  'future',
  'missing',
  'existing',
  'latest',
  'first',
  'none',
  'unknown',
])

export type MonitorTypes = Schema.Schema.Type<typeof MonitorTypesSchema>

export const AddAuthorOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    monitor: Schema.optionalKey(MonitorTypesSchema),
    booksToMonitor: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    monitored: Schema.optionalKey(Schema.Boolean),
    searchForMissingBooks: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['monitor', 'booksToMonitor', 'monitored', 'searchForMissingBooks'].includes(key),
    ),
  ),
)

export type AddAuthorOptions = Schema.Schema.Type<typeof AddAuthorOptionsSchema>

export const BookAddTypeSchema = Schema.Literals(['automatic', 'manual'])

export type BookAddType = Schema.Schema.Type<typeof BookAddTypeSchema>

export const AddBookOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    addType: Schema.optionalKey(BookAddTypeSchema),
    searchForNewBook: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['addType', 'searchForNewBook'].includes(key)),
  ),
)

export type AddBookOptions = Schema.Schema.Type<typeof AddBookOptionsSchema>

export const AllowFingerprintingSchema = Schema.Literals(['never', 'newFiles', 'allFiles'])

export type AllowFingerprinting = Schema.Schema.Type<typeof AllowFingerprintingSchema>

export const ApiInfoResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    current: Schema.optionalKey(Schema.NullOr(Schema.String)),
    deprecated: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['current', 'deprecated'].includes(key)),
  ),
)

export type ApiInfoResource = Schema.Schema.Type<typeof ApiInfoResourceSchema>

export const ApplyTagsSchema = Schema.Literals(['add', 'remove', 'replace'])

export type ApplyTags = Schema.Schema.Type<typeof ApplyTagsSchema>

export const AuthenticationRequiredTypeSchema = Schema.Literals([
  'enabled',
  'disabledForLocalAddresses',
])

export type AuthenticationRequiredType = Schema.Schema.Type<typeof AuthenticationRequiredTypeSchema>

export const AuthenticationTypeSchema = Schema.Literals(['none', 'basic', 'forms', 'external'])

export type AuthenticationType = Schema.Schema.Type<typeof AuthenticationTypeSchema>

export const NewItemMonitorTypesSchema = Schema.Literals(['all', 'none', 'new'])

export type NewItemMonitorTypes = Schema.Schema.Type<typeof NewItemMonitorTypesSchema>

export const AuthorStatusTypeSchema = Schema.Literals(['continuing', 'ended'])

export type AuthorStatusType = Schema.Schema.Type<typeof AuthorStatusTypeSchema>

export const MediaCoverTypesSchema = Schema.Literals([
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

export type MediaCoverTypes = Schema.Schema.Type<typeof MediaCoverTypesSchema>

export const MediaCoverSchema = Schema.StructWithRest(
  Schema.Struct({
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    coverType: Schema.optionalKey(MediaCoverTypesSchema),
    extension: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    remoteUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['url', 'coverType', 'extension', 'remoteUrl'].includes(key)),
  ),
)

export type MediaCover = Schema.Schema.Type<typeof MediaCoverSchema>

export const LinksSchema = Schema.StructWithRest(
  Schema.Struct({
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['url', 'name'].includes(key))),
)

export type Links = Schema.Schema.Type<typeof LinksSchema>

export const RatingsSchema = Schema.StructWithRest(
  Schema.Struct({
    votes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    value: Schema.optionalKey(Schema.Number),
    popularity: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['votes', 'value', 'popularity'].includes(key)),
  ),
)

export type Ratings = Schema.Schema.Type<typeof RatingsSchema>

export const AuthorMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    foreignAuthorId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    titleSlug: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nameLastFirst: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortNameLastFirst: Schema.optionalKey(Schema.NullOr(Schema.String)),
    aliases: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
    disambiguation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    gender: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hometown: Schema.optionalKey(Schema.NullOr(Schema.String)),
    born: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    died: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    status: Schema.optionalKey(AuthorStatusTypeSchema),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinksSchema))),
    genres: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    ratings: Schema.optionalKey(RatingsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'foreignAuthorId',
        'titleSlug',
        'name',
        'sortName',
        'nameLastFirst',
        'sortNameLastFirst',
        'aliases',
        'overview',
        'disambiguation',
        'gender',
        'hometown',
        'born',
        'died',
        'status',
        'images',
        'links',
        'genres',
        'ratings',
      ].includes(key),
    ),
  ),
)

export type AuthorMetadata = Schema.Schema.Type<typeof AuthorMetadataSchema>

export const AuthorMetadataLazyLoadedSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(AuthorMetadataSchema),
    isLoaded: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['value', 'isLoaded'].includes(key)),
  ),
)

export type AuthorMetadataLazyLoaded = Schema.Schema.Type<typeof AuthorMetadataLazyLoadedSchema>

export const ICustomFormatSpecificationSchema = Schema.StructWithRest(
  Schema.Struct({
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true })),
    infoLink: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    implementationName: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ readOnly: true }),
    ),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    negate: Schema.optionalKey(Schema.Boolean),
    required: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['order', 'infoLink', 'implementationName', 'name', 'negate', 'required'].includes(key),
    ),
  ),
)

export type ICustomFormatSpecification = Schema.Schema.Type<typeof ICustomFormatSpecificationSchema>

export const CustomFormatSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    includeCustomFormatWhenRenaming: Schema.optionalKey(Schema.Boolean),
    specifications: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ICustomFormatSpecificationSchema)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'name', 'includeCustomFormatWhenRenaming', 'specifications'].includes(key),
    ),
  ),
)

export type CustomFormat = Schema.Schema.Type<typeof CustomFormatSchema>

export const ProfileFormatItemSchema = Schema.StructWithRest(
  Schema.Struct({
    format: Schema.optionalKey(CustomFormatSchema),
    score: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['format', 'score'].includes(key)),
  ),
)

export type ProfileFormatItem = Schema.Schema.Type<typeof ProfileFormatItemSchema>

export const QualitySchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

export type Quality = Schema.Schema.Type<typeof QualitySchema>

type QualityProfileQualityItemType = {
  id?: number
  name?: string | null
  quality?: Schema.Schema.Type<typeof QualitySchema>
  items?: readonly QualityProfileQualityItemType[] | null
  allowed?: boolean
}

export const QualityProfileQualityItemSchema: Schema.Codec<QualityProfileQualityItemType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      quality: Schema.optionalKey(QualitySchema),
      items: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => QualityProfileQualityItemSchema))),
      ),
      allowed: Schema.optionalKey(Schema.Boolean),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'quality', 'items', 'allowed'].includes(key),
      ),
    ),
  )

export type QualityProfileQualityItem = Schema.Schema.Type<typeof QualityProfileQualityItemSchema>

export const QualityProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    upgradeAllowed: Schema.optionalKey(Schema.Boolean),
    cutoff: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    minFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    cutoffFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    formatItems: Schema.optionalKey(Schema.NullOr(Schema.Array(ProfileFormatItemSchema))),
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(QualityProfileQualityItemSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'upgradeAllowed',
        'cutoff',
        'minFormatScore',
        'cutoffFormatScore',
        'formatItems',
        'items',
      ].includes(key),
    ),
  ),
)

export type QualityProfile = Schema.Schema.Type<typeof QualityProfileSchema>

export const QualityProfileLazyLoadedSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(QualityProfileSchema),
    isLoaded: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['value', 'isLoaded'].includes(key)),
  ),
)

export type QualityProfileLazyLoaded = Schema.Schema.Type<typeof QualityProfileLazyLoadedSchema>

export const MetadataProfileSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    minPopularity: Schema.optionalKey(Schema.Number),
    skipMissingDate: Schema.optionalKey(Schema.Boolean),
    skipMissingIsbn: Schema.optionalKey(Schema.Boolean),
    skipPartsAndSets: Schema.optionalKey(Schema.Boolean),
    skipSeriesSecondary: Schema.optionalKey(Schema.Boolean),
    allowedLanguages: Schema.optionalKey(Schema.NullOr(Schema.String)),
    minPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    ignored: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'minPopularity',
        'skipMissingDate',
        'skipMissingIsbn',
        'skipPartsAndSets',
        'skipSeriesSecondary',
        'allowedLanguages',
        'minPages',
        'ignored',
      ].includes(key),
    ),
  ),
)

export type MetadataProfile = Schema.Schema.Type<typeof MetadataProfileSchema>

export const MetadataProfileLazyLoadedSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(MetadataProfileSchema),
    isLoaded: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['value', 'isLoaded'].includes(key)),
  ),
)

export type MetadataProfileLazyLoaded = Schema.Schema.Type<typeof MetadataProfileLazyLoadedSchema>

export const RevisionSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    real: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isRepack: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['version', 'real', 'isRepack'].includes(key)),
  ),
)

export type Revision = Schema.Schema.Type<typeof RevisionSchema>

export const QualityModelSchema = Schema.StructWithRest(
  Schema.Struct({
    quality: Schema.optionalKey(QualitySchema),
    revision: Schema.optionalKey(RevisionSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['quality', 'revision'].includes(key)),
  ),
)

export type QualityModel = Schema.Schema.Type<typeof QualityModelSchema>

export const IndexerFlagsSchema = Schema.Literals([
  'freeleech',
  'halfleech',
  'doubleUpload',
  'internal',
  'scene',
  'freeleech75',
  'freeleech25',
])

export type IndexerFlags = Schema.Schema.Type<typeof IndexerFlagsSchema>

export const MediaInfoModelSchema = Schema.StructWithRest(
  Schema.Struct({
    audioFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    audioBitrate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    audioChannels: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    audioBits: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    audioSampleRate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['audioFormat', 'audioBitrate', 'audioChannels', 'audioBits', 'audioSampleRate'].includes(
        key,
      ),
    ),
  ),
)

export type MediaInfoModel = Schema.Schema.Type<typeof MediaInfoModelSchema>

type AuthorType = {
  id?: number
  authorMetadataId?: number
  cleanName?: string | null
  monitored?: boolean
  monitorNewItems?: Schema.Schema.Type<typeof NewItemMonitorTypesSchema>
  lastInfoSync?: string | null
  path?: string | null
  rootFolderPath?: string | null
  added?: string
  qualityProfileId?: number
  metadataProfileId?: number
  tags?: readonly number[] | null
  addOptions?: Schema.Schema.Type<typeof AddAuthorOptionsSchema>
  metadata?: Schema.Schema.Type<typeof AuthorMetadataLazyLoadedSchema>
  qualityProfile?: Schema.Schema.Type<typeof QualityProfileLazyLoadedSchema>
  metadataProfile?: Schema.Schema.Type<typeof MetadataProfileLazyLoadedSchema>
  books?: Schema.Schema.Type<typeof BookListLazyLoadedSchema>
  series?: Schema.Schema.Type<typeof SeriesListLazyLoadedSchema>
  name?: string | null
  foreignAuthorId?: string | null
}

export const AuthorSchema: Schema.Codec<AuthorType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    authorMetadataId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    cleanName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    monitored: Schema.optionalKey(Schema.Boolean),
    monitorNewItems: Schema.optionalKey(NewItemMonitorTypesSchema),
    lastInfoSync: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    added: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    metadataProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
    ),
    addOptions: Schema.optionalKey(AddAuthorOptionsSchema),
    metadata: Schema.optionalKey(AuthorMetadataLazyLoadedSchema),
    qualityProfile: Schema.optionalKey(QualityProfileLazyLoadedSchema),
    metadataProfile: Schema.optionalKey(MetadataProfileLazyLoadedSchema),
    books: Schema.optionalKey(Schema.suspend(() => BookListLazyLoadedSchema)),
    series: Schema.optionalKey(Schema.suspend(() => SeriesListLazyLoadedSchema)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    foreignAuthorId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'authorMetadataId',
        'cleanName',
        'monitored',
        'monitorNewItems',
        'lastInfoSync',
        'path',
        'rootFolderPath',
        'added',
        'qualityProfileId',
        'metadataProfileId',
        'tags',
        'addOptions',
        'metadata',
        'qualityProfile',
        'metadataProfile',
        'books',
        'series',
        'name',
        'foreignAuthorId',
      ].includes(key),
    ),
  ),
)

export type Author = Schema.Schema.Type<typeof AuthorSchema>

type BookListLazyLoadedType = {
  value?: readonly Schema.Schema.Type<typeof BookSchema>[] | null
  isLoaded?: boolean
}

export const BookListLazyLoadedSchema: Schema.Codec<BookListLazyLoadedType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => BookSchema))).annotate({ readOnly: true }),
      ),
      isLoaded: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'isLoaded'].includes(key)),
    ),
  )

export type BookListLazyLoaded = Schema.Schema.Type<typeof BookListLazyLoadedSchema>

type BookType = {
  id?: number
  authorMetadataId?: number
  foreignBookId?: string | null
  foreignEditionId?: string | null
  titleSlug?: string | null
  title?: string | null
  releaseDate?: string | null
  links?: readonly Schema.Schema.Type<typeof LinksSchema>[] | null
  genres?: readonly string[] | null
  relatedBooks?: readonly number[] | null
  ratings?: Schema.Schema.Type<typeof RatingsSchema>
  lastSearchTime?: string | null
  cleanTitle?: string | null
  monitored?: boolean
  anyEditionOk?: boolean
  lastInfoSync?: string | null
  added?: string
  addOptions?: Schema.Schema.Type<typeof AddBookOptionsSchema>
  authorMetadata?: Schema.Schema.Type<typeof AuthorMetadataLazyLoadedSchema>
  author?: Schema.Schema.Type<typeof AuthorLazyLoadedSchema>
  editions?: Schema.Schema.Type<typeof EditionListLazyLoadedSchema>
  bookFiles?: Schema.Schema.Type<typeof BookFileListLazyLoadedSchema>
  seriesLinks?: Schema.Schema.Type<typeof SeriesBookLinkListLazyLoadedSchema>
}

export const BookSchema: Schema.Codec<BookType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    authorMetadataId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    foreignBookId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    foreignEditionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    titleSlug: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinksSchema))),
    genres: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    relatedBooks: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    ratings: Schema.optionalKey(RatingsSchema),
    lastSearchTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    cleanTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    monitored: Schema.optionalKey(Schema.Boolean),
    anyEditionOk: Schema.optionalKey(Schema.Boolean),
    lastInfoSync: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    added: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    addOptions: Schema.optionalKey(AddBookOptionsSchema),
    authorMetadata: Schema.optionalKey(AuthorMetadataLazyLoadedSchema),
    author: Schema.optionalKey(Schema.suspend(() => AuthorLazyLoadedSchema)),
    editions: Schema.optionalKey(Schema.suspend(() => EditionListLazyLoadedSchema)),
    bookFiles: Schema.optionalKey(Schema.suspend(() => BookFileListLazyLoadedSchema)),
    seriesLinks: Schema.optionalKey(Schema.suspend(() => SeriesBookLinkListLazyLoadedSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'authorMetadataId',
        'foreignBookId',
        'foreignEditionId',
        'titleSlug',
        'title',
        'releaseDate',
        'links',
        'genres',
        'relatedBooks',
        'ratings',
        'lastSearchTime',
        'cleanTitle',
        'monitored',
        'anyEditionOk',
        'lastInfoSync',
        'added',
        'addOptions',
        'authorMetadata',
        'author',
        'editions',
        'bookFiles',
        'seriesLinks',
      ].includes(key),
    ),
  ),
)

export type Book = Schema.Schema.Type<typeof BookSchema>

type AuthorLazyLoadedType = { value?: Schema.Schema.Type<typeof AuthorSchema>; isLoaded?: boolean }

export const AuthorLazyLoadedSchema: Schema.Codec<AuthorLazyLoadedType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      value: Schema.optionalKey(Schema.suspend(() => AuthorSchema)),
      isLoaded: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'isLoaded'].includes(key)),
    ),
  )

export type AuthorLazyLoaded = Schema.Schema.Type<typeof AuthorLazyLoadedSchema>

type EditionListLazyLoadedType = {
  value?: readonly Schema.Schema.Type<typeof EditionSchema>[] | null
  isLoaded?: boolean
}

export const EditionListLazyLoadedSchema: Schema.Codec<EditionListLazyLoadedType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => EditionSchema))).annotate({
          readOnly: true,
        }),
      ),
      isLoaded: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'isLoaded'].includes(key)),
    ),
  )

export type EditionListLazyLoaded = Schema.Schema.Type<typeof EditionListLazyLoadedSchema>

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
  images?: readonly Schema.Schema.Type<typeof MediaCoverSchema>[] | null
  links?: readonly Schema.Schema.Type<typeof LinksSchema>[] | null
  ratings?: Schema.Schema.Type<typeof RatingsSchema>
  monitored?: boolean
  manualAdd?: boolean
  book?: Schema.Schema.Type<typeof BookLazyLoadedSchema>
  bookFiles?: Schema.Schema.Type<typeof BookFileListLazyLoadedSchema>
}

export const EditionSchema: Schema.Codec<EditionType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    foreignEditionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    titleSlug: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isbn13: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asin: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    language: Schema.optionalKey(Schema.NullOr(Schema.String)),
    overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
    format: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isEbook: Schema.optionalKey(Schema.Boolean),
    disambiguation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    publisher: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pageCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    releaseDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinksSchema))),
    ratings: Schema.optionalKey(RatingsSchema),
    monitored: Schema.optionalKey(Schema.Boolean),
    manualAdd: Schema.optionalKey(Schema.Boolean),
    book: Schema.optionalKey(Schema.suspend(() => BookLazyLoadedSchema)),
    bookFiles: Schema.optionalKey(Schema.suspend(() => BookFileListLazyLoadedSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'bookId',
        'foreignEditionId',
        'titleSlug',
        'isbn13',
        'asin',
        'title',
        'language',
        'overview',
        'format',
        'isEbook',
        'disambiguation',
        'publisher',
        'pageCount',
        'releaseDate',
        'images',
        'links',
        'ratings',
        'monitored',
        'manualAdd',
        'book',
        'bookFiles',
      ].includes(key),
    ),
  ),
)

export type Edition = Schema.Schema.Type<typeof EditionSchema>

type BookLazyLoadedType = { value?: Schema.Schema.Type<typeof BookSchema>; isLoaded?: boolean }

export const BookLazyLoadedSchema: Schema.Codec<BookLazyLoadedType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      value: Schema.optionalKey(Schema.suspend(() => BookSchema)),
      isLoaded: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'isLoaded'].includes(key)),
    ),
  )

export type BookLazyLoaded = Schema.Schema.Type<typeof BookLazyLoadedSchema>

type BookFileListLazyLoadedType = {
  value?: readonly Schema.Schema.Type<typeof BookFileSchema>[] | null
  isLoaded?: boolean
}

export const BookFileListLazyLoadedSchema: Schema.Codec<BookFileListLazyLoadedType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => BookFileSchema))).annotate({
          readOnly: true,
        }),
      ),
      isLoaded: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'isLoaded'].includes(key)),
    ),
  )

export type BookFileListLazyLoaded = Schema.Schema.Type<typeof BookFileListLazyLoadedSchema>

type BookFileType = {
  id?: number
  path?: string | null
  size?: number
  modified?: string
  dateAdded?: string
  originalFilePath?: string | null
  sceneName?: string | null
  releaseGroup?: string | null
  quality?: Schema.Schema.Type<typeof QualityModelSchema>
  indexerFlags?: Schema.Schema.Type<typeof IndexerFlagsSchema>
  mediaInfo?: Schema.Schema.Type<typeof MediaInfoModelSchema>
  editionId?: number
  calibreId?: number
  part?: number
  author?: Schema.Schema.Type<typeof AuthorLazyLoadedSchema>
  edition?: Schema.Schema.Type<typeof EditionLazyLoadedSchema>
  partCount?: number
}

export const BookFileSchema: Schema.Codec<BookFileType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
    modified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateAdded: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    originalFilePath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sceneName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    quality: Schema.optionalKey(QualityModelSchema),
    indexerFlags: Schema.optionalKey(IndexerFlagsSchema),
    mediaInfo: Schema.optionalKey(MediaInfoModelSchema),
    editionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    calibreId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    part: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    author: Schema.optionalKey(Schema.suspend(() => AuthorLazyLoadedSchema)),
    edition: Schema.optionalKey(Schema.suspend(() => EditionLazyLoadedSchema)),
    partCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'path',
        'size',
        'modified',
        'dateAdded',
        'originalFilePath',
        'sceneName',
        'releaseGroup',
        'quality',
        'indexerFlags',
        'mediaInfo',
        'editionId',
        'calibreId',
        'part',
        'author',
        'edition',
        'partCount',
      ].includes(key),
    ),
  ),
)

export type BookFile = Schema.Schema.Type<typeof BookFileSchema>

type EditionLazyLoadedType = {
  value?: Schema.Schema.Type<typeof EditionSchema>
  isLoaded?: boolean
}

export const EditionLazyLoadedSchema: Schema.Codec<EditionLazyLoadedType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      value: Schema.optionalKey(Schema.suspend(() => EditionSchema)),
      isLoaded: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'isLoaded'].includes(key)),
    ),
  )

export type EditionLazyLoaded = Schema.Schema.Type<typeof EditionLazyLoadedSchema>

type SeriesBookLinkListLazyLoadedType = {
  value?: readonly Schema.Schema.Type<typeof SeriesBookLinkSchema>[] | null
  isLoaded?: boolean
}

export const SeriesBookLinkListLazyLoadedSchema: Schema.Codec<
  SeriesBookLinkListLazyLoadedType,
  unknown
> = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => SeriesBookLinkSchema))).annotate({
        readOnly: true,
      }),
    ),
    isLoaded: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['value', 'isLoaded'].includes(key)),
  ),
)

export type SeriesBookLinkListLazyLoaded = Schema.Schema.Type<
  typeof SeriesBookLinkListLazyLoadedSchema
>

type SeriesBookLinkType = {
  id?: number
  position?: string | null
  seriesPosition?: number
  seriesId?: number
  bookId?: number
  isPrimary?: boolean
  series?: Schema.Schema.Type<typeof SeriesLazyLoadedSchema>
  book?: Schema.Schema.Type<typeof BookLazyLoadedSchema>
}

export const SeriesBookLinkSchema: Schema.Codec<SeriesBookLinkType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      position: Schema.optionalKey(Schema.NullOr(Schema.String)),
      seriesPosition: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      bookId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      isPrimary: Schema.optionalKey(Schema.Boolean),
      series: Schema.optionalKey(Schema.suspend(() => SeriesLazyLoadedSchema)),
      book: Schema.optionalKey(Schema.suspend(() => BookLazyLoadedSchema)),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'position',
          'seriesPosition',
          'seriesId',
          'bookId',
          'isPrimary',
          'series',
          'book',
        ].includes(key),
      ),
    ),
  )

export type SeriesBookLink = Schema.Schema.Type<typeof SeriesBookLinkSchema>

type SeriesLazyLoadedType = { value?: Schema.Schema.Type<typeof SeriesSchema>; isLoaded?: boolean }

export const SeriesLazyLoadedSchema: Schema.Codec<SeriesLazyLoadedType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      value: Schema.optionalKey(Schema.suspend(() => SeriesSchema)),
      isLoaded: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'isLoaded'].includes(key)),
    ),
  )

export type SeriesLazyLoaded = Schema.Schema.Type<typeof SeriesLazyLoadedSchema>

type SeriesType = {
  id?: number
  foreignSeriesId?: string | null
  title?: string | null
  description?: string | null
  numbered?: boolean
  workCount?: number
  primaryWorkCount?: number
  linkItems?: Schema.Schema.Type<typeof SeriesBookLinkListLazyLoadedSchema>
  books?: Schema.Schema.Type<typeof BookListLazyLoadedSchema>
  foreignAuthorId?: string | null
}

export const SeriesSchema: Schema.Codec<SeriesType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    foreignSeriesId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    numbered: Schema.optionalKey(Schema.Boolean),
    workCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    primaryWorkCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    linkItems: Schema.optionalKey(Schema.suspend(() => SeriesBookLinkListLazyLoadedSchema)),
    books: Schema.optionalKey(Schema.suspend(() => BookListLazyLoadedSchema)),
    foreignAuthorId: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'foreignSeriesId',
        'title',
        'description',
        'numbered',
        'workCount',
        'primaryWorkCount',
        'linkItems',
        'books',
        'foreignAuthorId',
      ].includes(key),
    ),
  ),
)

export type Series = Schema.Schema.Type<typeof SeriesSchema>

type SeriesListLazyLoadedType = {
  value?: readonly Schema.Schema.Type<typeof SeriesSchema>[] | null
  isLoaded?: boolean
}

export const SeriesListLazyLoadedSchema: Schema.Codec<SeriesListLazyLoadedType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      value: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => SeriesSchema))).annotate({
          readOnly: true,
        }),
      ),
      isLoaded: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'isLoaded'].includes(key)),
    ),
  )

export type SeriesListLazyLoaded = Schema.Schema.Type<typeof SeriesListLazyLoadedSchema>

export const AuthorEditorResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    authorIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    monitored: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    monitorNewItems: Schema.optionalKey(NewItemMonitorTypesSchema),
    qualityProfileId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    metadataProfileId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    applyTags: Schema.optionalKey(ApplyTagsSchema),
    moveFiles: Schema.optionalKey(Schema.Boolean),
    deleteFiles: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'authorIds',
        'monitored',
        'monitorNewItems',
        'qualityProfileId',
        'metadataProfileId',
        'rootFolderPath',
        'tags',
        'applyTags',
        'moveFiles',
        'deleteFiles',
      ].includes(key),
    ),
  ),
)

export type AuthorEditorResource = Schema.Schema.Type<typeof AuthorEditorResourceSchema>

export const AuthorStatisticsResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    bookFileCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    availableBookCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalBookCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sizeOnDisk: Schema.optionalKey(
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
    percentOfBooks: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'bookFileCount',
        'bookCount',
        'availableBookCount',
        'totalBookCount',
        'sizeOnDisk',
        'percentOfBooks',
      ].includes(key),
    ),
  ),
)

export type AuthorStatisticsResource = Schema.Schema.Type<typeof AuthorStatisticsResourceSchema>

export const AuthorResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    authorMetadataId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    status: Schema.optionalKey(AuthorStatusTypeSchema),
    ended: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    authorNameLastFirst: Schema.optionalKey(Schema.NullOr(Schema.String)),
    foreignAuthorId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    titleSlug: Schema.optionalKey(Schema.NullOr(Schema.String)),
    overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
    disambiguation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinksSchema))),
    nextBook: Schema.optionalKey(BookSchema),
    lastBook: Schema.optionalKey(BookSchema),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
    remotePoster: Schema.optionalKey(Schema.NullOr(Schema.String)),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    metadataProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    monitored: Schema.optionalKey(Schema.Boolean),
    monitorNewItems: Schema.optionalKey(NewItemMonitorTypesSchema),
    rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    folder: Schema.optionalKey(Schema.NullOr(Schema.String)),
    genres: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    cleanName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortNameLastFirst: Schema.optionalKey(Schema.NullOr(Schema.String)),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
    ),
    added: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    addOptions: Schema.optionalKey(AddAuthorOptionsSchema),
    ratings: Schema.optionalKey(RatingsSchema),
    statistics: Schema.optionalKey(AuthorStatisticsResourceSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'authorMetadataId',
        'status',
        'ended',
        'authorName',
        'authorNameLastFirst',
        'foreignAuthorId',
        'titleSlug',
        'overview',
        'disambiguation',
        'links',
        'nextBook',
        'lastBook',
        'images',
        'remotePoster',
        'path',
        'qualityProfileId',
        'metadataProfileId',
        'monitored',
        'monitorNewItems',
        'rootFolderPath',
        'folder',
        'genres',
        'cleanName',
        'sortName',
        'sortNameLastFirst',
        'tags',
        'added',
        'addOptions',
        'ratings',
        'statistics',
      ].includes(key),
    ),
  ),
)

export type AuthorResource = Schema.Schema.Type<typeof AuthorResourceSchema>

export const AuthorTitleInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    titleWithoutYear: Schema.optionalKey(Schema.NullOr(Schema.String)),
    year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['title', 'titleWithoutYear', 'year'].includes(key)),
  ),
)

export type AuthorTitleInfo = Schema.Schema.Type<typeof AuthorTitleInfoSchema>

export const BackupTypeSchema = Schema.Literals(['scheduled', 'manual', 'update'])

export type BackupType = Schema.Schema.Type<typeof BackupTypeSchema>

export const BackupResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(BackupTypeSchema),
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
    time: Schema.optionalKey(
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
    Object.keys(input).every((key) => ['id', 'name', 'path', 'type', 'size', 'time'].includes(key)),
  ),
)

export type BackupResource = Schema.Schema.Type<typeof BackupResourceSchema>

export const BlocklistBulkResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ids'].includes(key))))

export type BlocklistBulkResource = Schema.Schema.Type<typeof BlocklistBulkResourceSchema>

export const SelectOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    hint: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['value', 'name', 'order', 'hint'].includes(key)),
  ),
)

export type SelectOption = Schema.Schema.Type<typeof SelectOptionSchema>

export const FieldSchema = Schema.StructWithRest(
  Schema.Struct({
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    label: Schema.optionalKey(Schema.NullOr(Schema.String)),
    unit: Schema.optionalKey(Schema.NullOr(Schema.String)),
    helpText: Schema.optionalKey(Schema.NullOr(Schema.String)),
    helpTextWarning: Schema.optionalKey(Schema.NullOr(Schema.String)),
    helpLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
    value: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    advanced: Schema.optionalKey(Schema.Boolean),
    selectOptions: Schema.optionalKey(Schema.NullOr(Schema.Array(SelectOptionSchema))),
    selectOptionsProviderAction: Schema.optionalKey(Schema.NullOr(Schema.String)),
    section: Schema.optionalKey(Schema.NullOr(Schema.String)),
    hidden: Schema.optionalKey(Schema.NullOr(Schema.String)),
    placeholder: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isFloat: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'order',
        'name',
        'label',
        'unit',
        'helpText',
        'helpTextWarning',
        'helpLink',
        'value',
        'type',
        'advanced',
        'selectOptions',
        'selectOptionsProviderAction',
        'section',
        'hidden',
        'placeholder',
        'isFloat',
      ].includes(key),
    ),
  ),
)

export type Field = Schema.Schema.Type<typeof FieldSchema>

type CustomFormatSpecificationSchemaType = {
  id?: number
  name?: string | null
  implementation?: string | null
  implementationName?: string | null
  infoLink?: string | null
  negate?: boolean
  required?: boolean
  fields?: readonly Schema.Schema.Type<typeof FieldSchema>[] | null
  presets?: readonly CustomFormatSpecificationSchemaType[] | null
}

export const CustomFormatSpecificationSchemaSchema: Schema.Codec<
  CustomFormatSpecificationSchemaType,
  unknown
> = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
    negate: Schema.optionalKey(Schema.Boolean),
    required: Schema.optionalKey(Schema.Boolean),
    fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
    presets: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => CustomFormatSpecificationSchemaSchema))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'implementation',
        'implementationName',
        'infoLink',
        'negate',
        'required',
        'fields',
        'presets',
      ].includes(key),
    ),
  ),
)

export type CustomFormatSpecificationSchema = Schema.Schema.Type<
  typeof CustomFormatSpecificationSchemaSchema
>

export const CustomFormatResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    includeCustomFormatWhenRenaming: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    specifications: Schema.optionalKey(
      Schema.NullOr(Schema.Array(CustomFormatSpecificationSchemaSchema)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'name', 'includeCustomFormatWhenRenaming', 'specifications'].includes(key),
    ),
  ),
)

export type CustomFormatResource = Schema.Schema.Type<typeof CustomFormatResourceSchema>

export const DownloadProtocolSchema = Schema.Literals(['unknown', 'usenet', 'torrent'])

export type DownloadProtocol = Schema.Schema.Type<typeof DownloadProtocolSchema>

export const BlocklistResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    authorId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    sourceTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    quality: Schema.optionalKey(QualityModelSchema),
    customFormats: Schema.optionalKey(Schema.NullOr(Schema.Array(CustomFormatResourceSchema))),
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    protocol: Schema.optionalKey(DownloadProtocolSchema),
    indexer: Schema.optionalKey(Schema.NullOr(Schema.String)),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    author: Schema.optionalKey(AuthorResourceSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'authorId',
        'bookIds',
        'sourceTitle',
        'quality',
        'customFormats',
        'date',
        'protocol',
        'indexer',
        'message',
        'author',
      ].includes(key),
    ),
  ),
)

export type BlocklistResource = Schema.Schema.Type<typeof BlocklistResourceSchema>

export const SortDirectionSchema = Schema.Literals(['default', 'ascending', 'descending'])

export type SortDirection = Schema.Schema.Type<typeof SortDirectionSchema>

export const BlocklistResourcePagingResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sortKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortDirection: Schema.optionalKey(SortDirectionSchema),
    totalRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    records: Schema.optionalKey(Schema.NullOr(Schema.Array(BlocklistResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['page', 'pageSize', 'sortKey', 'sortDirection', 'totalRecords', 'records'].includes(key),
    ),
  ),
)

export type BlocklistResourcePagingResource = Schema.Schema.Type<
  typeof BlocklistResourcePagingResourceSchema
>

export const BookEditorResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    bookIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    monitored: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    deleteFiles: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    addImportListExclusion: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['bookIds', 'monitored', 'deleteFiles', 'addImportListExclusion'].includes(key),
    ),
  ),
)

export type BookEditorResource = Schema.Schema.Type<typeof BookEditorResourceSchema>

export const BookFileListResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    bookFileIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    quality: Schema.optionalKey(QualityModelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['bookFileIds', 'quality'].includes(key)),
  ),
)

export type BookFileListResource = Schema.Schema.Type<typeof BookFileListResourceSchema>

export const MediaInfoResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    audioChannels: Schema.optionalKey(Schema.Number),
    audioBitRate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    audioCodec: Schema.optionalKey(Schema.NullOr(Schema.String)),
    audioBits: Schema.optionalKey(Schema.NullOr(Schema.String)),
    audioSampleRate: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'audioChannels',
        'audioBitRate',
        'audioCodec',
        'audioBits',
        'audioSampleRate',
      ].includes(key),
    ),
  ),
)

export type MediaInfoResource = Schema.Schema.Type<typeof MediaInfoResourceSchema>

export const IsoCountrySchema = Schema.StructWithRest(
  Schema.Struct({
    twoLetterCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['twoLetterCode', 'name'].includes(key)),
  ),
)

export type IsoCountry = Schema.Schema.Type<typeof IsoCountrySchema>

export const ParsedTrackInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cleanTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    authors: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    authorTitle: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    bookTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesIndex: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isbn: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asin: Schema.optionalKey(Schema.NullOr(Schema.String)),
    goodreadsId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    authorMBId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    bookMBId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseMBId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    recordingMBId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    trackMBId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    discNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    discCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    country: Schema.optionalKey(IsoCountrySchema),
    year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    publisher: Schema.optionalKey(Schema.NullOr(Schema.String)),
    label: Schema.optionalKey(Schema.NullOr(Schema.String)),
    source: Schema.optionalKey(Schema.NullOr(Schema.String)),
    catalogNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
    disambiguation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    duration: Schema.optionalKey(Schema.String),
    quality: Schema.optionalKey(QualityModelSchema),
    mediaInfo: Schema.optionalKey(MediaInfoModelSchema),
    trackNumbers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    language: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseHash: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'title',
        'cleanTitle',
        'authors',
        'authorTitle',
        'bookTitle',
        'seriesTitle',
        'seriesIndex',
        'isbn',
        'asin',
        'goodreadsId',
        'authorMBId',
        'bookMBId',
        'releaseMBId',
        'recordingMBId',
        'trackMBId',
        'discNumber',
        'discCount',
        'country',
        'year',
        'publisher',
        'label',
        'source',
        'catalogNumber',
        'disambiguation',
        'duration',
        'quality',
        'mediaInfo',
        'trackNumbers',
        'language',
        'releaseGroup',
        'releaseHash',
      ].includes(key),
    ),
  ),
)

export type ParsedTrackInfo = Schema.Schema.Type<typeof ParsedTrackInfoSchema>

export const BookFileResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    authorId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
    dateAdded: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    quality: Schema.optionalKey(QualityModelSchema),
    qualityWeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    indexerFlags: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    mediaInfo: Schema.optionalKey(MediaInfoResourceSchema),
    qualityCutoffNotMet: Schema.optionalKey(Schema.Boolean),
    audioTags: Schema.optionalKey(ParsedTrackInfoSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'authorId',
        'bookId',
        'path',
        'size',
        'dateAdded',
        'quality',
        'qualityWeight',
        'indexerFlags',
        'mediaInfo',
        'qualityCutoffNotMet',
        'audioTags',
      ].includes(key),
    ),
  ),
)

export type BookFileResource = Schema.Schema.Type<typeof BookFileResourceSchema>

export const BookStatisticsResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    bookFileCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalBookCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sizeOnDisk: Schema.optionalKey(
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
    percentOfBooks: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['bookFileCount', 'bookCount', 'totalBookCount', 'sizeOnDisk', 'percentOfBooks'].includes(
        key,
      ),
    ),
  ),
)

export type BookStatisticsResource = Schema.Schema.Type<typeof BookStatisticsResourceSchema>

export const EditionResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    foreignEditionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    titleSlug: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isbn13: Schema.optionalKey(Schema.NullOr(Schema.String)),
    asin: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    language: Schema.optionalKey(Schema.NullOr(Schema.String)),
    overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
    format: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isEbook: Schema.optionalKey(Schema.Boolean),
    disambiguation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    publisher: Schema.optionalKey(Schema.NullOr(Schema.String)),
    pageCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    releaseDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinksSchema))),
    ratings: Schema.optionalKey(RatingsSchema),
    monitored: Schema.optionalKey(Schema.Boolean),
    manualAdd: Schema.optionalKey(Schema.Boolean),
    remoteCover: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'bookId',
        'foreignEditionId',
        'titleSlug',
        'isbn13',
        'asin',
        'title',
        'language',
        'overview',
        'format',
        'isEbook',
        'disambiguation',
        'publisher',
        'pageCount',
        'releaseDate',
        'images',
        'links',
        'ratings',
        'monitored',
        'manualAdd',
        'remoteCover',
      ].includes(key),
    ),
  ),
)

export type EditionResource = Schema.Schema.Type<typeof EditionResourceSchema>

export const BookResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    authorTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    disambiguation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
    authorId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    foreignBookId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    foreignEditionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    titleSlug: Schema.optionalKey(Schema.NullOr(Schema.String)),
    monitored: Schema.optionalKey(Schema.Boolean),
    anyEditionOk: Schema.optionalKey(Schema.Boolean),
    ratings: Schema.optionalKey(RatingsSchema),
    releaseDate: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    pageCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    genres: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    author: Schema.optionalKey(AuthorResourceSchema),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinksSchema))),
    statistics: Schema.optionalKey(BookStatisticsResourceSchema),
    added: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    addOptions: Schema.optionalKey(AddBookOptionsSchema),
    remoteCover: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastSearchTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    editions: Schema.optionalKey(Schema.NullOr(Schema.Array(EditionResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'title',
        'authorTitle',
        'seriesTitle',
        'disambiguation',
        'overview',
        'authorId',
        'foreignBookId',
        'foreignEditionId',
        'titleSlug',
        'monitored',
        'anyEditionOk',
        'ratings',
        'releaseDate',
        'pageCount',
        'genres',
        'author',
        'images',
        'links',
        'statistics',
        'added',
        'addOptions',
        'remoteCover',
        'lastSearchTime',
        'editions',
      ].includes(key),
    ),
  ),
)

export type BookResource = Schema.Schema.Type<typeof BookResourceSchema>

export const BookResourcePagingResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sortKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortDirection: Schema.optionalKey(SortDirectionSchema),
    totalRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    records: Schema.optionalKey(Schema.NullOr(Schema.Array(BookResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['page', 'pageSize', 'sortKey', 'sortDirection', 'totalRecords', 'records'].includes(key),
    ),
  ),
)

export type BookResourcePagingResource = Schema.Schema.Type<typeof BookResourcePagingResourceSchema>

export const BooksMonitoredResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    bookIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    monitored: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['bookIds', 'monitored'].includes(key)),
  ),
)

export type BooksMonitoredResource = Schema.Schema.Type<typeof BooksMonitoredResourceSchema>

export const BookshelfAuthorResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    monitored: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    books: Schema.optionalKey(Schema.NullOr(Schema.Array(BookResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'monitored', 'books'].includes(key)),
  ),
)

export type BookshelfAuthorResource = Schema.Schema.Type<typeof BookshelfAuthorResourceSchema>

export const MonitoringOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    monitor: Schema.optionalKey(MonitorTypesSchema),
    booksToMonitor: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    monitored: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['monitor', 'booksToMonitor', 'monitored'].includes(key)),
  ),
)

export type MonitoringOptions = Schema.Schema.Type<typeof MonitoringOptionsSchema>

export const BookshelfResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    authors: Schema.optionalKey(Schema.NullOr(Schema.Array(BookshelfAuthorResourceSchema))),
    monitoringOptions: Schema.optionalKey(MonitoringOptionsSchema),
    monitorNewItems: Schema.optionalKey(NewItemMonitorTypesSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['authors', 'monitoringOptions', 'monitorNewItems'].includes(key),
    ),
  ),
)

export type BookshelfResource = Schema.Schema.Type<typeof BookshelfResourceSchema>

export const CertificateValidationTypeSchema = Schema.Literals([
  'enabled',
  'disabledForLocalAddresses',
  'disabled',
])

export type CertificateValidationType = Schema.Schema.Type<typeof CertificateValidationTypeSchema>

export const CommandTriggerSchema = Schema.Literals(['unspecified', 'manual', 'scheduled'])

export type CommandTrigger = Schema.Schema.Type<typeof CommandTriggerSchema>

export const CommandSchema = Schema.StructWithRest(
  Schema.Struct({
    sendUpdatesToClient: Schema.optionalKey(Schema.Boolean),
    updateScheduledTask: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    completionMessage: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ readOnly: true }),
    ),
    requiresDiskAccess: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    isExclusive: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    isTypeExclusive: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    isLongRunning: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
    name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    lastExecutionTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    lastStartTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    trigger: Schema.optionalKey(CommandTriggerSchema),
    suppressMessages: Schema.optionalKey(Schema.Boolean),
    clientUserAgent: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'sendUpdatesToClient',
        'updateScheduledTask',
        'completionMessage',
        'requiresDiskAccess',
        'isExclusive',
        'isTypeExclusive',
        'isLongRunning',
        'name',
        'lastExecutionTime',
        'lastStartTime',
        'trigger',
        'suppressMessages',
        'clientUserAgent',
      ].includes(key),
    ),
  ),
)

export type Command = Schema.Schema.Type<typeof CommandSchema>

export const CommandPrioritySchema = Schema.Literals(['normal', 'high', 'low'])

export type CommandPriority = Schema.Schema.Type<typeof CommandPrioritySchema>

export const CommandStatusSchema = Schema.Literals([
  'queued',
  'started',
  'completed',
  'failed',
  'aborted',
  'cancelled',
  'orphaned',
])

export type CommandStatus = Schema.Schema.Type<typeof CommandStatusSchema>

export const CommandResultSchema = Schema.Literals(['unknown', 'successful', 'unsuccessful'])

export type CommandResult = Schema.Schema.Type<typeof CommandResultSchema>

export const CommandResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    commandName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    body: Schema.optionalKey(CommandSchema),
    priority: Schema.optionalKey(CommandPrioritySchema),
    status: Schema.optionalKey(CommandStatusSchema),
    result: Schema.optionalKey(CommandResultSchema),
    queued: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    started: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    ended: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    duration: Schema.optionalKey(Schema.NullOr(Schema.String)),
    exception: Schema.optionalKey(Schema.NullOr(Schema.String)),
    trigger: Schema.optionalKey(CommandTriggerSchema),
    clientUserAgent: Schema.optionalKey(Schema.NullOr(Schema.String)),
    stateChangeTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    sendUpdatesToClient: Schema.optionalKey(Schema.Boolean),
    updateScheduledTask: Schema.optionalKey(Schema.Boolean),
    lastExecutionTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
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
        'name',
        'commandName',
        'message',
        'body',
        'priority',
        'status',
        'result',
        'queued',
        'started',
        'ended',
        'duration',
        'exception',
        'trigger',
        'clientUserAgent',
        'stateChangeTime',
        'sendUpdatesToClient',
        'updateScheduledTask',
        'lastExecutionTime',
      ].includes(key),
    ),
  ),
)

export type CommandResource = Schema.Schema.Type<typeof CommandResourceSchema>

export const CustomFilterResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    label: Schema.optionalKey(Schema.NullOr(Schema.String)),
    filters: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Record(Schema.String, Schema.Unknown))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'type', 'label', 'filters'].includes(key)),
  ),
)

export type CustomFilterResource = Schema.Schema.Type<typeof CustomFilterResourceSchema>

export const DatabaseTypeSchema = Schema.Literals(['sqLite', 'postgreSQL'])

export type DatabaseType = Schema.Schema.Type<typeof DatabaseTypeSchema>

export const DelayProfileResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    enableUsenet: Schema.optionalKey(Schema.Boolean),
    enableTorrent: Schema.optionalKey(Schema.Boolean),
    preferredProtocol: Schema.optionalKey(DownloadProtocolSchema),
    usenetDelay: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    torrentDelay: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bypassIfHighestQuality: Schema.optionalKey(Schema.Boolean),
    bypassIfAboveCustomFormatScore: Schema.optionalKey(Schema.Boolean),
    minimumCustomFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'enableUsenet',
        'enableTorrent',
        'preferredProtocol',
        'usenetDelay',
        'torrentDelay',
        'bypassIfHighestQuality',
        'bypassIfAboveCustomFormatScore',
        'minimumCustomFormatScore',
        'order',
        'tags',
      ].includes(key),
    ),
  ),
)

export type DelayProfileResource = Schema.Schema.Type<typeof DelayProfileResourceSchema>

export const DevelopmentConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    metadataSource: Schema.optionalKey(Schema.NullOr(Schema.String)),
    consoleLogLevel: Schema.optionalKey(Schema.NullOr(Schema.String)),
    logSql: Schema.optionalKey(Schema.Boolean),
    logRotate: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    filterSentryEvents: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'metadataSource',
        'consoleLogLevel',
        'logSql',
        'logRotate',
        'filterSentryEvents',
      ].includes(key),
    ),
  ),
)

export type DevelopmentConfigResource = Schema.Schema.Type<typeof DevelopmentConfigResourceSchema>

export const DiskSpaceResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    label: Schema.optionalKey(Schema.NullOr(Schema.String)),
    freeSpace: Schema.optionalKey(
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
    totalSpace: Schema.optionalKey(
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
      ['id', 'path', 'label', 'freeSpace', 'totalSpace'].includes(key),
    ),
  ),
)

export type DiskSpaceResource = Schema.Schema.Type<typeof DiskSpaceResourceSchema>

export const DownloadClientBulkResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    applyTags: Schema.optionalKey(ApplyTagsSchema),
    enable: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    priority: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    removeCompletedDownloads: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    removeFailedDownloads: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'ids',
        'tags',
        'applyTags',
        'enable',
        'priority',
        'removeCompletedDownloads',
        'removeFailedDownloads',
      ].includes(key),
    ),
  ),
)

export type DownloadClientBulkResource = Schema.Schema.Type<typeof DownloadClientBulkResourceSchema>

export const DownloadClientConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    downloadClientWorkingFolders: Schema.optionalKey(Schema.NullOr(Schema.String)),
    enableCompletedDownloadHandling: Schema.optionalKey(Schema.Boolean),
    autoRedownloadFailed: Schema.optionalKey(Schema.Boolean),
    autoRedownloadFailedFromInteractiveSearch: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'downloadClientWorkingFolders',
        'enableCompletedDownloadHandling',
        'autoRedownloadFailed',
        'autoRedownloadFailedFromInteractiveSearch',
      ].includes(key),
    ),
  ),
)

export type DownloadClientConfigResource = Schema.Schema.Type<
  typeof DownloadClientConfigResourceSchema
>

export const ProviderMessageTypeSchema = Schema.Literals(['info', 'warning', 'error'])

export type ProviderMessageType = Schema.Schema.Type<typeof ProviderMessageTypeSchema>

export const ProviderMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(ProviderMessageTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['message', 'type'].includes(key)),
  ),
)

export type ProviderMessage = Schema.Schema.Type<typeof ProviderMessageSchema>

type DownloadClientResourceType = {
  id?: number
  name?: string | null
  fields?: readonly Schema.Schema.Type<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: Schema.Schema.Type<typeof ProviderMessageSchema>
  tags?: readonly number[] | null
  presets?: readonly DownloadClientResourceType[] | null
  enable?: boolean
  protocol?: Schema.Schema.Type<typeof DownloadProtocolSchema>
  priority?: number
  removeCompletedDownloads?: boolean
  removeFailedDownloads?: boolean
}

export const DownloadClientResourceSchema: Schema.Codec<DownloadClientResourceType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
      implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
      configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
      infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
      message: Schema.optionalKey(ProviderMessageSchema),
      tags: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
      ),
      presets: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => DownloadClientResourceSchema))),
      ),
      enable: Schema.optionalKey(Schema.Boolean),
      protocol: Schema.optionalKey(DownloadProtocolSchema),
      priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      removeCompletedDownloads: Schema.optionalKey(Schema.Boolean),
      removeFailedDownloads: Schema.optionalKey(Schema.Boolean),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'fields',
          'implementationName',
          'implementation',
          'configContract',
          'infoLink',
          'message',
          'tags',
          'presets',
          'enable',
          'protocol',
          'priority',
          'removeCompletedDownloads',
          'removeFailedDownloads',
        ].includes(key),
      ),
    ),
  )

export type DownloadClientResource = Schema.Schema.Type<typeof DownloadClientResourceSchema>

export const EntityHistoryEventTypeSchema = Schema.Literals([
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

export type EntityHistoryEventType = Schema.Schema.Type<typeof EntityHistoryEventTypeSchema>

export const FileDateTypeSchema = Schema.Literals(['none', 'bookReleaseDate'])

export type FileDateType = Schema.Schema.Type<typeof FileDateTypeSchema>

export const HealthCheckResultSchema = Schema.Literals(['ok', 'notice', 'warning', 'error'])

export type HealthCheckResult = Schema.Schema.Type<typeof HealthCheckResultSchema>

export const HealthResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    source: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(HealthCheckResultSchema),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    wikiUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'source', 'type', 'message', 'wikiUrl'].includes(key)),
  ),
)

export type HealthResource = Schema.Schema.Type<typeof HealthResourceSchema>

export const HistoryResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    authorId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sourceTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    quality: Schema.optionalKey(QualityModelSchema),
    customFormats: Schema.optionalKey(Schema.NullOr(Schema.Array(CustomFormatResourceSchema))),
    customFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    qualityCutoffNotMet: Schema.optionalKey(Schema.Boolean),
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    downloadId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    eventType: Schema.optionalKey(EntityHistoryEventTypeSchema),
    data: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
    ),
    book: Schema.optionalKey(BookResourceSchema),
    author: Schema.optionalKey(AuthorResourceSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'bookId',
        'authorId',
        'sourceTitle',
        'quality',
        'customFormats',
        'customFormatScore',
        'qualityCutoffNotMet',
        'date',
        'downloadId',
        'eventType',
        'data',
        'book',
        'author',
      ].includes(key),
    ),
  ),
)

export type HistoryResource = Schema.Schema.Type<typeof HistoryResourceSchema>

export const HistoryResourcePagingResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sortKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortDirection: Schema.optionalKey(SortDirectionSchema),
    totalRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    records: Schema.optionalKey(Schema.NullOr(Schema.Array(HistoryResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['page', 'pageSize', 'sortKey', 'sortDirection', 'totalRecords', 'records'].includes(key),
    ),
  ),
)

export type HistoryResourcePagingResource = Schema.Schema.Type<
  typeof HistoryResourcePagingResourceSchema
>

export const UpdateMechanismSchema = Schema.Literals([
  'builtIn',
  'script',
  'external',
  'apt',
  'docker',
])

export type UpdateMechanism = Schema.Schema.Type<typeof UpdateMechanismSchema>

export const ProxyTypeSchema = Schema.Literals(['http', 'socks4', 'socks5'])

export type ProxyType = Schema.Schema.Type<typeof ProxyTypeSchema>

export const HostConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bindAddress: Schema.optionalKey(Schema.NullOr(Schema.String)),
    port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sslPort: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    enableSsl: Schema.optionalKey(Schema.Boolean),
    launchBrowser: Schema.optionalKey(Schema.Boolean),
    authenticationMethod: Schema.optionalKey(AuthenticationTypeSchema),
    authenticationRequired: Schema.optionalKey(AuthenticationRequiredTypeSchema),
    analyticsEnabled: Schema.optionalKey(Schema.Boolean),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
    password: Schema.optionalKey(Schema.NullOr(Schema.String)),
    passwordConfirmation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    logLevel: Schema.optionalKey(Schema.NullOr(Schema.String)),
    consoleLogLevel: Schema.optionalKey(Schema.NullOr(Schema.String)),
    branch: Schema.optionalKey(Schema.NullOr(Schema.String)),
    apiKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sslCertPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sslCertPassword: Schema.optionalKey(Schema.NullOr(Schema.String)),
    urlBase: Schema.optionalKey(Schema.NullOr(Schema.String)),
    instanceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    applicationUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    updateAutomatically: Schema.optionalKey(Schema.Boolean),
    updateMechanism: Schema.optionalKey(UpdateMechanismSchema),
    updateScriptPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    proxyEnabled: Schema.optionalKey(Schema.Boolean),
    proxyType: Schema.optionalKey(ProxyTypeSchema),
    proxyHostname: Schema.optionalKey(Schema.NullOr(Schema.String)),
    proxyPort: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    proxyUsername: Schema.optionalKey(Schema.NullOr(Schema.String)),
    proxyPassword: Schema.optionalKey(Schema.NullOr(Schema.String)),
    proxyBypassFilter: Schema.optionalKey(Schema.NullOr(Schema.String)),
    proxyBypassLocalAddresses: Schema.optionalKey(Schema.Boolean),
    certificateValidation: Schema.optionalKey(CertificateValidationTypeSchema),
    backupFolder: Schema.optionalKey(Schema.NullOr(Schema.String)),
    backupInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    backupRetention: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    trustCgnatIpAddresses: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'bindAddress',
        'port',
        'sslPort',
        'enableSsl',
        'launchBrowser',
        'authenticationMethod',
        'authenticationRequired',
        'analyticsEnabled',
        'username',
        'password',
        'passwordConfirmation',
        'logLevel',
        'consoleLogLevel',
        'branch',
        'apiKey',
        'sslCertPath',
        'sslCertPassword',
        'urlBase',
        'instanceName',
        'applicationUrl',
        'updateAutomatically',
        'updateMechanism',
        'updateScriptPath',
        'proxyEnabled',
        'proxyType',
        'proxyHostname',
        'proxyPort',
        'proxyUsername',
        'proxyPassword',
        'proxyBypassFilter',
        'proxyBypassLocalAddresses',
        'certificateValidation',
        'backupFolder',
        'backupInterval',
        'backupRetention',
        'trustCgnatIpAddresses',
      ].includes(key),
    ),
  ),
)

export type HostConfigResource = Schema.Schema.Type<typeof HostConfigResourceSchema>

export const ImportListBulkResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    applyTags: Schema.optionalKey(ApplyTagsSchema),
    enableAutomaticAdd: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    qualityProfileId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    metadataProfileId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'ids',
        'tags',
        'applyTags',
        'enableAutomaticAdd',
        'rootFolderPath',
        'qualityProfileId',
        'metadataProfileId',
      ].includes(key),
    ),
  ),
)

export type ImportListBulkResource = Schema.Schema.Type<typeof ImportListBulkResourceSchema>

export const ImportListExclusionResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    foreignId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'foreignId', 'authorName'].includes(key)),
  ),
)

export type ImportListExclusionResource = Schema.Schema.Type<
  typeof ImportListExclusionResourceSchema
>

export const ImportListMonitorTypeSchema = Schema.Literals(['none', 'specificBook', 'entireAuthor'])

export type ImportListMonitorType = Schema.Schema.Type<typeof ImportListMonitorTypeSchema>

export const ImportListTypeSchema = Schema.Literals(['program', 'goodreads', 'other'])

export type ImportListType = Schema.Schema.Type<typeof ImportListTypeSchema>

type ImportListResourceType = {
  id?: number
  name?: string | null
  fields?: readonly Schema.Schema.Type<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: Schema.Schema.Type<typeof ProviderMessageSchema>
  tags?: readonly number[] | null
  presets?: readonly ImportListResourceType[] | null
  enableAutomaticAdd?: boolean
  shouldMonitor?: Schema.Schema.Type<typeof ImportListMonitorTypeSchema>
  shouldMonitorExisting?: boolean
  shouldSearch?: boolean
  rootFolderPath?: string | null
  monitorNewItems?: Schema.Schema.Type<typeof NewItemMonitorTypesSchema>
  qualityProfileId?: number
  metadataProfileId?: number
  listType?: Schema.Schema.Type<typeof ImportListTypeSchema>
  listOrder?: number
  minRefreshInterval?: string
}

export const ImportListResourceSchema: Schema.Codec<ImportListResourceType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
      implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
      configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
      infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
      message: Schema.optionalKey(ProviderMessageSchema),
      tags: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
      ),
      presets: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => ImportListResourceSchema))),
      ),
      enableAutomaticAdd: Schema.optionalKey(Schema.Boolean),
      shouldMonitor: Schema.optionalKey(ImportListMonitorTypeSchema),
      shouldMonitorExisting: Schema.optionalKey(Schema.Boolean),
      shouldSearch: Schema.optionalKey(Schema.Boolean),
      rootFolderPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
      monitorNewItems: Schema.optionalKey(NewItemMonitorTypesSchema),
      qualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      metadataProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      listType: Schema.optionalKey(ImportListTypeSchema),
      listOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      minRefreshInterval: Schema.optionalKey(Schema.String),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'fields',
          'implementationName',
          'implementation',
          'configContract',
          'infoLink',
          'message',
          'tags',
          'presets',
          'enableAutomaticAdd',
          'shouldMonitor',
          'shouldMonitorExisting',
          'shouldSearch',
          'rootFolderPath',
          'monitorNewItems',
          'qualityProfileId',
          'metadataProfileId',
          'listType',
          'listOrder',
          'minRefreshInterval',
        ].includes(key),
      ),
    ),
  )

export type ImportListResource = Schema.Schema.Type<typeof ImportListResourceSchema>

export const IndexerBulkResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    tags: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
    applyTags: Schema.optionalKey(ApplyTagsSchema),
    enableRss: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    enableAutomaticSearch: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    enableInteractiveSearch: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    priority: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'ids',
        'tags',
        'applyTags',
        'enableRss',
        'enableAutomaticSearch',
        'enableInteractiveSearch',
        'priority',
      ].includes(key),
    ),
  ),
)

export type IndexerBulkResource = Schema.Schema.Type<typeof IndexerBulkResourceSchema>

export const IndexerConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    minimumAge: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    maximumSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    retention: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    rssSyncInterval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'minimumAge', 'maximumSize', 'retention', 'rssSyncInterval'].includes(key),
    ),
  ),
)

export type IndexerConfigResource = Schema.Schema.Type<typeof IndexerConfigResourceSchema>

export const IndexerFlagResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nameLower: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'name', 'nameLower'].includes(key)),
  ),
)

export type IndexerFlagResource = Schema.Schema.Type<typeof IndexerFlagResourceSchema>

type IndexerResourceType = {
  id?: number
  name?: string | null
  fields?: readonly Schema.Schema.Type<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: Schema.Schema.Type<typeof ProviderMessageSchema>
  tags?: readonly number[] | null
  presets?: readonly IndexerResourceType[] | null
  enableRss?: boolean
  enableAutomaticSearch?: boolean
  enableInteractiveSearch?: boolean
  supportsRss?: boolean
  supportsSearch?: boolean
  protocol?: Schema.Schema.Type<typeof DownloadProtocolSchema>
  priority?: number
  downloadClientId?: number
}

export const IndexerResourceSchema: Schema.Codec<IndexerResourceType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
      implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
      configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
      infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
      message: Schema.optionalKey(ProviderMessageSchema),
      tags: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
      ),
      presets: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => IndexerResourceSchema))),
      ),
      enableRss: Schema.optionalKey(Schema.Boolean),
      enableAutomaticSearch: Schema.optionalKey(Schema.Boolean),
      enableInteractiveSearch: Schema.optionalKey(Schema.Boolean),
      supportsRss: Schema.optionalKey(Schema.Boolean),
      supportsSearch: Schema.optionalKey(Schema.Boolean),
      protocol: Schema.optionalKey(DownloadProtocolSchema),
      priority: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      downloadClientId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'fields',
          'implementationName',
          'implementation',
          'configContract',
          'infoLink',
          'message',
          'tags',
          'presets',
          'enableRss',
          'enableAutomaticSearch',
          'enableInteractiveSearch',
          'supportsRss',
          'supportsSearch',
          'protocol',
          'priority',
          'downloadClientId',
        ].includes(key),
      ),
    ),
  )

export type IndexerResource = Schema.Schema.Type<typeof IndexerResourceSchema>

export const LanguageResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nameLower: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'name', 'nameLower'].includes(key)),
  ),
)

export type LanguageResource = Schema.Schema.Type<typeof LanguageResourceSchema>

export const LogFileResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    filename: Schema.optionalKey(Schema.NullOr(Schema.String)),
    lastWriteTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    contentsUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    downloadUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'filename', 'lastWriteTime', 'contentsUrl', 'downloadUrl'].includes(key),
    ),
  ),
)

export type LogFileResource = Schema.Schema.Type<typeof LogFileResourceSchema>

export const LogResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    time: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    exception: Schema.optionalKey(Schema.NullOr(Schema.String)),
    exceptionType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    level: Schema.optionalKey(Schema.NullOr(Schema.String)),
    logger: Schema.optionalKey(Schema.NullOr(Schema.String)),
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    method: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'time', 'exception', 'exceptionType', 'level', 'logger', 'message', 'method'].includes(
        key,
      ),
    ),
  ),
)

export type LogResource = Schema.Schema.Type<typeof LogResourceSchema>

export const LogResourcePagingResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sortKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortDirection: Schema.optionalKey(SortDirectionSchema),
    totalRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    records: Schema.optionalKey(Schema.NullOr(Schema.Array(LogResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['page', 'pageSize', 'sortKey', 'sortDirection', 'totalRecords', 'records'].includes(key),
    ),
  ),
)

export type LogResourcePagingResource = Schema.Schema.Type<typeof LogResourcePagingResourceSchema>

export const RejectionTypeSchema = Schema.Literals(['permanent', 'temporary'])

export type RejectionType = Schema.Schema.Type<typeof RejectionTypeSchema>

export const RejectionSchema = Schema.StructWithRest(
  Schema.Struct({
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(RejectionTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['reason', 'type'].includes(key))),
)

export type Rejection = Schema.Schema.Type<typeof RejectionSchema>

export const ManualImportResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
    author: Schema.optionalKey(AuthorResourceSchema),
    book: Schema.optionalKey(BookResourceSchema),
    foreignEditionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    quality: Schema.optionalKey(QualityModelSchema),
    releaseGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    qualityWeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    downloadId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    indexerFlags: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    rejections: Schema.optionalKey(Schema.NullOr(Schema.Array(RejectionSchema))),
    audioTags: Schema.optionalKey(ParsedTrackInfoSchema),
    additionalFile: Schema.optionalKey(Schema.Boolean),
    replaceExistingFiles: Schema.optionalKey(Schema.Boolean),
    disableReleaseSwitching: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'path',
        'name',
        'size',
        'author',
        'book',
        'foreignEditionId',
        'quality',
        'releaseGroup',
        'qualityWeight',
        'downloadId',
        'indexerFlags',
        'rejections',
        'audioTags',
        'additionalFile',
        'replaceExistingFiles',
        'disableReleaseSwitching',
      ].includes(key),
    ),
  ),
)

export type ManualImportResource = Schema.Schema.Type<typeof ManualImportResourceSchema>

export const ManualImportUpdateResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    authorId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    bookId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    foreignEditionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    quality: Schema.optionalKey(QualityModelSchema),
    releaseGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    indexerFlags: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    downloadId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    additionalFile: Schema.optionalKey(Schema.Boolean),
    replaceExistingFiles: Schema.optionalKey(Schema.Boolean),
    disableReleaseSwitching: Schema.optionalKey(Schema.Boolean),
    rejections: Schema.optionalKey(Schema.NullOr(Schema.Array(RejectionSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'path',
        'name',
        'authorId',
        'bookId',
        'foreignEditionId',
        'quality',
        'releaseGroup',
        'indexerFlags',
        'downloadId',
        'additionalFile',
        'replaceExistingFiles',
        'disableReleaseSwitching',
        'rejections',
      ].includes(key),
    ),
  ),
)

export type ManualImportUpdateResource = Schema.Schema.Type<typeof ManualImportUpdateResourceSchema>

export const ProperDownloadTypesSchema = Schema.Literals([
  'preferAndUpgrade',
  'doNotUpgrade',
  'doNotPrefer',
])

export type ProperDownloadTypes = Schema.Schema.Type<typeof ProperDownloadTypesSchema>

export const RescanAfterRefreshTypeSchema = Schema.Literals(['always', 'afterManual', 'never'])

export type RescanAfterRefreshType = Schema.Schema.Type<typeof RescanAfterRefreshTypeSchema>

export const MediaManagementConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    autoUnmonitorPreviouslyDownloadedBooks: Schema.optionalKey(Schema.Boolean),
    recycleBin: Schema.optionalKey(Schema.NullOr(Schema.String)),
    recycleBinCleanupDays: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    downloadPropersAndRepacks: Schema.optionalKey(ProperDownloadTypesSchema),
    createEmptyAuthorFolders: Schema.optionalKey(Schema.Boolean),
    deleteEmptyFolders: Schema.optionalKey(Schema.Boolean),
    fileDate: Schema.optionalKey(FileDateTypeSchema),
    watchLibraryForChanges: Schema.optionalKey(Schema.Boolean),
    rescanAfterRefresh: Schema.optionalKey(RescanAfterRefreshTypeSchema),
    allowFingerprinting: Schema.optionalKey(AllowFingerprintingSchema),
    setPermissionsLinux: Schema.optionalKey(Schema.Boolean),
    chmodFolder: Schema.optionalKey(Schema.NullOr(Schema.String)),
    chownGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    skipFreeSpaceCheckWhenImporting: Schema.optionalKey(Schema.Boolean),
    minimumFreeSpaceWhenImporting: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    copyUsingHardlinks: Schema.optionalKey(Schema.Boolean),
    importExtraFiles: Schema.optionalKey(Schema.Boolean),
    extraFileExtensions: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'autoUnmonitorPreviouslyDownloadedBooks',
        'recycleBin',
        'recycleBinCleanupDays',
        'downloadPropersAndRepacks',
        'createEmptyAuthorFolders',
        'deleteEmptyFolders',
        'fileDate',
        'watchLibraryForChanges',
        'rescanAfterRefresh',
        'allowFingerprinting',
        'setPermissionsLinux',
        'chmodFolder',
        'chownGroup',
        'skipFreeSpaceCheckWhenImporting',
        'minimumFreeSpaceWhenImporting',
        'copyUsingHardlinks',
        'importExtraFiles',
        'extraFileExtensions',
      ].includes(key),
    ),
  ),
)

export type MediaManagementConfigResource = Schema.Schema.Type<
  typeof MediaManagementConfigResourceSchema
>

export const MetadataProfileResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    minPopularity: Schema.optionalKey(Schema.Number),
    skipMissingDate: Schema.optionalKey(Schema.Boolean),
    skipMissingIsbn: Schema.optionalKey(Schema.Boolean),
    skipPartsAndSets: Schema.optionalKey(Schema.Boolean),
    skipSeriesSecondary: Schema.optionalKey(Schema.Boolean),
    allowedLanguages: Schema.optionalKey(Schema.NullOr(Schema.String)),
    minPages: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    ignored: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'minPopularity',
        'skipMissingDate',
        'skipMissingIsbn',
        'skipPartsAndSets',
        'skipSeriesSecondary',
        'allowedLanguages',
        'minPages',
        'ignored',
      ].includes(key),
    ),
  ),
)

export type MetadataProfileResource = Schema.Schema.Type<typeof MetadataProfileResourceSchema>

export const WriteAudioTagsTypeSchema = Schema.Literals(['no', 'newFiles', 'allFiles', 'sync'])

export type WriteAudioTagsType = Schema.Schema.Type<typeof WriteAudioTagsTypeSchema>

export const WriteBookTagsTypeSchema = Schema.Literals(['newFiles', 'allFiles', 'sync'])

export type WriteBookTagsType = Schema.Schema.Type<typeof WriteBookTagsTypeSchema>

export const MetadataProviderConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    writeAudioTags: Schema.optionalKey(WriteAudioTagsTypeSchema),
    scrubAudioTags: Schema.optionalKey(Schema.Boolean),
    writeBookTags: Schema.optionalKey(WriteBookTagsTypeSchema),
    updateCovers: Schema.optionalKey(Schema.Boolean),
    embedMetadata: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'writeAudioTags',
        'scrubAudioTags',
        'writeBookTags',
        'updateCovers',
        'embedMetadata',
      ].includes(key),
    ),
  ),
)

export type MetadataProviderConfigResource = Schema.Schema.Type<
  typeof MetadataProviderConfigResourceSchema
>

type MetadataResourceType = {
  id?: number
  name?: string | null
  fields?: readonly Schema.Schema.Type<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: Schema.Schema.Type<typeof ProviderMessageSchema>
  tags?: readonly number[] | null
  presets?: readonly MetadataResourceType[] | null
  enable?: boolean
}

export const MetadataResourceSchema: Schema.Codec<MetadataResourceType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
      implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
      configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
      infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
      message: Schema.optionalKey(ProviderMessageSchema),
      tags: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
      ),
      presets: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => MetadataResourceSchema))),
      ),
      enable: Schema.optionalKey(Schema.Boolean),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'fields',
          'implementationName',
          'implementation',
          'configContract',
          'infoLink',
          'message',
          'tags',
          'presets',
          'enable',
        ].includes(key),
      ),
    ),
  )

export type MetadataResource = Schema.Schema.Type<typeof MetadataResourceSchema>

export const NamingConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    renameBooks: Schema.optionalKey(Schema.Boolean),
    replaceIllegalCharacters: Schema.optionalKey(Schema.Boolean),
    colonReplacementFormat: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    standardBookFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    authorFolderFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    includeAuthorName: Schema.optionalKey(Schema.Boolean),
    includeBookTitle: Schema.optionalKey(Schema.Boolean),
    includeQuality: Schema.optionalKey(Schema.Boolean),
    replaceSpaces: Schema.optionalKey(Schema.Boolean),
    separator: Schema.optionalKey(Schema.NullOr(Schema.String)),
    numberStyle: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'renameBooks',
        'replaceIllegalCharacters',
        'colonReplacementFormat',
        'standardBookFormat',
        'authorFolderFormat',
        'includeAuthorName',
        'includeBookTitle',
        'includeQuality',
        'replaceSpaces',
        'separator',
        'numberStyle',
      ].includes(key),
    ),
  ),
)

export type NamingConfigResource = Schema.Schema.Type<typeof NamingConfigResourceSchema>

type NotificationResourceType = {
  id?: number
  name?: string | null
  fields?: readonly Schema.Schema.Type<typeof FieldSchema>[] | null
  implementationName?: string | null
  implementation?: string | null
  configContract?: string | null
  infoLink?: string | null
  message?: Schema.Schema.Type<typeof ProviderMessageSchema>
  tags?: readonly number[] | null
  presets?: readonly NotificationResourceType[] | null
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

export const NotificationResourceSchema: Schema.Codec<NotificationResourceType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      name: Schema.optionalKey(Schema.NullOr(Schema.String)),
      fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
      implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
      configContract: Schema.optionalKey(Schema.NullOr(Schema.String)),
      infoLink: Schema.optionalKey(Schema.NullOr(Schema.String)),
      message: Schema.optionalKey(ProviderMessageSchema),
      tags: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
      ),
      presets: Schema.optionalKey(
        Schema.NullOr(Schema.Array(Schema.suspend(() => NotificationResourceSchema))),
      ),
      link: Schema.optionalKey(Schema.NullOr(Schema.String)),
      onGrab: Schema.optionalKey(Schema.Boolean),
      onReleaseImport: Schema.optionalKey(Schema.Boolean),
      onUpgrade: Schema.optionalKey(Schema.Boolean),
      onRename: Schema.optionalKey(Schema.Boolean),
      onAuthorAdded: Schema.optionalKey(Schema.Boolean),
      onAuthorDelete: Schema.optionalKey(Schema.Boolean),
      onBookDelete: Schema.optionalKey(Schema.Boolean),
      onBookFileDelete: Schema.optionalKey(Schema.Boolean),
      onBookFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
      onHealthIssue: Schema.optionalKey(Schema.Boolean),
      onDownloadFailure: Schema.optionalKey(Schema.Boolean),
      onImportFailure: Schema.optionalKey(Schema.Boolean),
      onBookRetag: Schema.optionalKey(Schema.Boolean),
      onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
      supportsOnGrab: Schema.optionalKey(Schema.Boolean),
      supportsOnReleaseImport: Schema.optionalKey(Schema.Boolean),
      supportsOnUpgrade: Schema.optionalKey(Schema.Boolean),
      supportsOnRename: Schema.optionalKey(Schema.Boolean),
      supportsOnAuthorAdded: Schema.optionalKey(Schema.Boolean),
      supportsOnAuthorDelete: Schema.optionalKey(Schema.Boolean),
      supportsOnBookDelete: Schema.optionalKey(Schema.Boolean),
      supportsOnBookFileDelete: Schema.optionalKey(Schema.Boolean),
      supportsOnBookFileDeleteForUpgrade: Schema.optionalKey(Schema.Boolean),
      supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
      includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
      supportsOnDownloadFailure: Schema.optionalKey(Schema.Boolean),
      supportsOnImportFailure: Schema.optionalKey(Schema.Boolean),
      supportsOnBookRetag: Schema.optionalKey(Schema.Boolean),
      supportsOnApplicationUpdate: Schema.optionalKey(Schema.Boolean),
      testCommand: Schema.optionalKey(Schema.NullOr(Schema.String)),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'name',
          'fields',
          'implementationName',
          'implementation',
          'configContract',
          'infoLink',
          'message',
          'tags',
          'presets',
          'link',
          'onGrab',
          'onReleaseImport',
          'onUpgrade',
          'onRename',
          'onAuthorAdded',
          'onAuthorDelete',
          'onBookDelete',
          'onBookFileDelete',
          'onBookFileDeleteForUpgrade',
          'onHealthIssue',
          'onDownloadFailure',
          'onImportFailure',
          'onBookRetag',
          'onApplicationUpdate',
          'supportsOnGrab',
          'supportsOnReleaseImport',
          'supportsOnUpgrade',
          'supportsOnRename',
          'supportsOnAuthorAdded',
          'supportsOnAuthorDelete',
          'supportsOnBookDelete',
          'supportsOnBookFileDelete',
          'supportsOnBookFileDeleteForUpgrade',
          'supportsOnHealthIssue',
          'includeHealthWarnings',
          'supportsOnDownloadFailure',
          'supportsOnImportFailure',
          'supportsOnBookRetag',
          'supportsOnApplicationUpdate',
          'testCommand',
        ].includes(key),
      ),
    ),
  )

export type NotificationResource = Schema.Schema.Type<typeof NotificationResourceSchema>

export const ParsedBookInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    bookTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    authorTitleInfo: Schema.optionalKey(AuthorTitleInfoSchema),
    quality: Schema.optionalKey(QualityModelSchema),
    releaseDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    discography: Schema.optionalKey(Schema.Boolean),
    discographyStart: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    discographyEnd: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    releaseGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseHash: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'bookTitle',
        'authorName',
        'authorTitleInfo',
        'quality',
        'releaseDate',
        'discography',
        'discographyStart',
        'discographyEnd',
        'releaseGroup',
        'releaseHash',
        'releaseVersion',
        'releaseTitle',
      ].includes(key),
    ),
  ),
)

export type ParsedBookInfo = Schema.Schema.Type<typeof ParsedBookInfoSchema>

export const ParseResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    parsedBookInfo: Schema.optionalKey(ParsedBookInfoSchema),
    author: Schema.optionalKey(AuthorResourceSchema),
    books: Schema.optionalKey(Schema.NullOr(Schema.Array(BookResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'title', 'parsedBookInfo', 'author', 'books'].includes(key),
    ),
  ),
)

export type ParseResource = Schema.Schema.Type<typeof ParseResourceSchema>

export const PingResourceSchema = Schema.StructWithRest(
  Schema.Struct({ status: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['status'].includes(key))))

export type PingResource = Schema.Schema.Type<typeof PingResourceSchema>

export const ProfileFormatItemResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    format: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    score: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'format', 'name', 'score'].includes(key)),
  ),
)

export type ProfileFormatItemResource = Schema.Schema.Type<typeof ProfileFormatItemResourceSchema>

export const QualityDefinitionResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    quality: Schema.optionalKey(QualitySchema),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    weight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    minSize: Schema.optionalKey(Schema.NullOr(Schema.Number)),
    maxSize: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'quality', 'title', 'weight', 'minSize', 'maxSize'].includes(key),
    ),
  ),
)

export type QualityDefinitionResource = Schema.Schema.Type<typeof QualityDefinitionResourceSchema>

type QualityProfileQualityItemResourceType = {
  id?: number
  name?: string | null
  quality?: Schema.Schema.Type<typeof QualitySchema>
  items?: readonly QualityProfileQualityItemResourceType[] | null
  allowed?: boolean
}

export const QualityProfileQualityItemResourceSchema: Schema.Codec<
  QualityProfileQualityItemResourceType,
  unknown
> = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    quality: Schema.optionalKey(QualitySchema),
    items: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.suspend(() => QualityProfileQualityItemResourceSchema))),
    ),
    allowed: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'name', 'quality', 'items', 'allowed'].includes(key)),
  ),
)

export type QualityProfileQualityItemResource = Schema.Schema.Type<
  typeof QualityProfileQualityItemResourceSchema
>

export const QualityProfileResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    upgradeAllowed: Schema.optionalKey(Schema.Boolean),
    cutoff: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    items: Schema.optionalKey(Schema.NullOr(Schema.Array(QualityProfileQualityItemResourceSchema))),
    minFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    cutoffFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    formatItems: Schema.optionalKey(Schema.NullOr(Schema.Array(ProfileFormatItemResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'upgradeAllowed',
        'cutoff',
        'items',
        'minFormatScore',
        'cutoffFormatScore',
        'formatItems',
      ].includes(key),
    ),
  ),
)

export type QualityProfileResource = Schema.Schema.Type<typeof QualityProfileResourceSchema>

export const QueueBulkResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ids'].includes(key))))

export type QueueBulkResource = Schema.Schema.Type<typeof QueueBulkResourceSchema>

export const TrackedDownloadStatusSchema = Schema.Literals(['ok', 'warning', 'error'])

export type TrackedDownloadStatus = Schema.Schema.Type<typeof TrackedDownloadStatusSchema>

export const TrackedDownloadStateSchema = Schema.Literals([
  'downloading',
  'downloadFailed',
  'downloadFailedPending',
  'importPending',
  'importing',
  'importFailed',
  'imported',
  'ignored',
])

export type TrackedDownloadState = Schema.Schema.Type<typeof TrackedDownloadStateSchema>

export const TrackedDownloadStatusMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    messages: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['title', 'messages'].includes(key)),
  ),
)

export type TrackedDownloadStatusMessage = Schema.Schema.Type<
  typeof TrackedDownloadStatusMessageSchema
>

export const QueueResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    authorId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    bookId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    author: Schema.optionalKey(AuthorResourceSchema),
    book: Schema.optionalKey(BookResourceSchema),
    quality: Schema.optionalKey(QualityModelSchema),
    customFormats: Schema.optionalKey(Schema.NullOr(Schema.Array(CustomFormatResourceSchema))),
    customFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    size: Schema.optionalKey(Schema.Number),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sizeleft: Schema.optionalKey(Schema.Number),
    timeleft: Schema.optionalKey(Schema.NullOr(Schema.String)),
    estimatedCompletionTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    status: Schema.optionalKey(Schema.NullOr(Schema.String)),
    trackedDownloadStatus: Schema.optionalKey(TrackedDownloadStatusSchema),
    trackedDownloadState: Schema.optionalKey(TrackedDownloadStateSchema),
    statusMessages: Schema.optionalKey(
      Schema.NullOr(Schema.Array(TrackedDownloadStatusMessageSchema)),
    ),
    errorMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
    downloadId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    protocol: Schema.optionalKey(DownloadProtocolSchema),
    downloadClient: Schema.optionalKey(Schema.NullOr(Schema.String)),
    downloadClientHasPostImportCategory: Schema.optionalKey(Schema.Boolean),
    indexer: Schema.optionalKey(Schema.NullOr(Schema.String)),
    outputPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    downloadForced: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'authorId',
        'bookId',
        'author',
        'book',
        'quality',
        'customFormats',
        'customFormatScore',
        'size',
        'title',
        'sizeleft',
        'timeleft',
        'estimatedCompletionTime',
        'status',
        'trackedDownloadStatus',
        'trackedDownloadState',
        'statusMessages',
        'errorMessage',
        'downloadId',
        'protocol',
        'downloadClient',
        'downloadClientHasPostImportCategory',
        'indexer',
        'outputPath',
        'downloadForced',
      ].includes(key),
    ),
  ),
)

export type QueueResource = Schema.Schema.Type<typeof QueueResourceSchema>

export const QueueResourcePagingResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sortKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortDirection: Schema.optionalKey(SortDirectionSchema),
    totalRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    records: Schema.optionalKey(Schema.NullOr(Schema.Array(QueueResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['page', 'pageSize', 'sortKey', 'sortDirection', 'totalRecords', 'records'].includes(key),
    ),
  ),
)

export type QueueResourcePagingResource = Schema.Schema.Type<
  typeof QueueResourcePagingResourceSchema
>

export const QueueStatusResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    unknownCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    errors: Schema.optionalKey(Schema.Boolean),
    warnings: Schema.optionalKey(Schema.Boolean),
    unknownErrors: Schema.optionalKey(Schema.Boolean),
    unknownWarnings: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'totalCount',
        'count',
        'unknownCount',
        'errors',
        'warnings',
        'unknownErrors',
        'unknownWarnings',
      ].includes(key),
    ),
  ),
)

export type QueueStatusResource = Schema.Schema.Type<typeof QueueStatusResourceSchema>

export const ReleaseProfileResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    enabled: Schema.optionalKey(Schema.Boolean),
    required: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    ignored: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    indexerId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'enabled', 'required', 'ignored', 'indexerId', 'tags'].includes(key),
    ),
  ),
)

export type ReleaseProfileResource = Schema.Schema.Type<typeof ReleaseProfileResourceSchema>

export const ReleaseResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    guid: Schema.optionalKey(Schema.NullOr(Schema.String)),
    quality: Schema.optionalKey(QualityModelSchema),
    qualityWeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    age: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    ageHours: Schema.optionalKey(Schema.Number),
    ageMinutes: Schema.optionalKey(Schema.Number),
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
    indexerId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    indexer: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    subGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseHash: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    discography: Schema.optionalKey(Schema.Boolean),
    sceneSource: Schema.optionalKey(Schema.Boolean),
    airDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    authorName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    bookTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    approved: Schema.optionalKey(Schema.Boolean),
    temporarilyRejected: Schema.optionalKey(Schema.Boolean),
    rejected: Schema.optionalKey(Schema.Boolean),
    rejections: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    publishDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    commentUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    downloadUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    infoUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    downloadAllowed: Schema.optionalKey(Schema.Boolean),
    releaseWeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    customFormats: Schema.optionalKey(Schema.NullOr(Schema.Array(CustomFormatResourceSchema))),
    customFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    magnetUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
    infoHash: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seeders: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    leechers: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    protocol: Schema.optionalKey(DownloadProtocolSchema),
    indexerFlags: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    authorId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    bookId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    downloadClientId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    downloadClient: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'guid',
        'quality',
        'qualityWeight',
        'age',
        'ageHours',
        'ageMinutes',
        'size',
        'indexerId',
        'indexer',
        'releaseGroup',
        'subGroup',
        'releaseHash',
        'title',
        'discography',
        'sceneSource',
        'airDate',
        'authorName',
        'bookTitle',
        'approved',
        'temporarilyRejected',
        'rejected',
        'rejections',
        'publishDate',
        'commentUrl',
        'downloadUrl',
        'infoUrl',
        'downloadAllowed',
        'releaseWeight',
        'customFormats',
        'customFormatScore',
        'magnetUrl',
        'infoHash',
        'seeders',
        'leechers',
        'protocol',
        'indexerFlags',
        'authorId',
        'bookId',
        'downloadClientId',
        'downloadClient',
      ].includes(key),
    ),
  ),
)

export type ReleaseResource = Schema.Schema.Type<typeof ReleaseResourceSchema>

export const RemotePathMappingResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    host: Schema.optionalKey(Schema.NullOr(Schema.String)),
    remotePath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    localPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'host', 'remotePath', 'localPath'].includes(key)),
  ),
)

export type RemotePathMappingResource = Schema.Schema.Type<typeof RemotePathMappingResourceSchema>

export const RenameBookResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    authorId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookFileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    existingPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    newPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'authorId', 'bookId', 'bookFileId', 'existingPath', 'newPath'].includes(key),
    ),
  ),
)

export type RenameBookResource = Schema.Schema.Type<typeof RenameBookResourceSchema>

export const TagDifferenceSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.optionalKey(Schema.NullOr(Schema.String)),
    oldValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
    newValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['field', 'oldValue', 'newValue'].includes(key)),
  ),
)

export type TagDifference = Schema.Schema.Type<typeof TagDifferenceSchema>

export const RetagBookResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    authorId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    trackNumbers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    bookFileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    changes: Schema.optionalKey(Schema.NullOr(Schema.Array(TagDifferenceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'authorId', 'bookId', 'trackNumbers', 'bookFileId', 'path', 'changes'].includes(key),
    ),
  ),
)

export type RetagBookResource = Schema.Schema.Type<typeof RetagBookResourceSchema>

export const RootFolderResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    defaultMetadataProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    defaultQualityProfileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    defaultMonitorOption: Schema.optionalKey(MonitorTypesSchema),
    defaultNewItemMonitorOption: Schema.optionalKey(NewItemMonitorTypesSchema),
    defaultTags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
    ),
    isCalibreLibrary: Schema.optionalKey(Schema.Boolean),
    host: Schema.optionalKey(Schema.NullOr(Schema.String)),
    port: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    urlBase: Schema.optionalKey(Schema.NullOr(Schema.String)),
    username: Schema.optionalKey(Schema.NullOr(Schema.String)),
    password: Schema.optionalKey(Schema.NullOr(Schema.String)),
    library: Schema.optionalKey(Schema.NullOr(Schema.String)),
    outputFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    outputProfile: Schema.optionalKey(Schema.NullOr(Schema.String)),
    useSsl: Schema.optionalKey(Schema.Boolean),
    accessible: Schema.optionalKey(Schema.Boolean),
    freeSpace: Schema.optionalKey(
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
    totalSpace: Schema.optionalKey(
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
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'path',
        'defaultMetadataProfileId',
        'defaultQualityProfileId',
        'defaultMonitorOption',
        'defaultNewItemMonitorOption',
        'defaultTags',
        'isCalibreLibrary',
        'host',
        'port',
        'urlBase',
        'username',
        'password',
        'library',
        'outputFormat',
        'outputProfile',
        'useSsl',
        'accessible',
        'freeSpace',
        'totalSpace',
      ].includes(key),
    ),
  ),
)

export type RootFolderResource = Schema.Schema.Type<typeof RootFolderResourceSchema>

export const RuntimeModeSchema = Schema.Literals(['console', 'service', 'tray'])

export type RuntimeMode = Schema.Schema.Type<typeof RuntimeModeSchema>

export const SeriesBookLinkResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    position: Schema.optionalKey(Schema.NullOr(Schema.String)),
    seriesPosition: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    seriesId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    bookId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'position', 'seriesPosition', 'seriesId', 'bookId'].includes(key),
    ),
  ),
)

export type SeriesBookLinkResource = Schema.Schema.Type<typeof SeriesBookLinkResourceSchema>

export const SeriesResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(SeriesBookLinkResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'title', 'description', 'links'].includes(key)),
  ),
)

export type SeriesResource = Schema.Schema.Type<typeof SeriesResourceSchema>

export const SystemResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    appName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    instanceName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    version: Schema.optionalKey(Schema.NullOr(Schema.String)),
    buildTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    isDebug: Schema.optionalKey(Schema.Boolean),
    isProduction: Schema.optionalKey(Schema.Boolean),
    isAdmin: Schema.optionalKey(Schema.Boolean),
    isUserInteractive: Schema.optionalKey(Schema.Boolean),
    startupPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    appData: Schema.optionalKey(Schema.NullOr(Schema.String)),
    osName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    osVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    isNetCore: Schema.optionalKey(Schema.Boolean),
    isLinux: Schema.optionalKey(Schema.Boolean),
    isOsx: Schema.optionalKey(Schema.Boolean),
    isWindows: Schema.optionalKey(Schema.Boolean),
    isDocker: Schema.optionalKey(Schema.Boolean),
    mode: Schema.optionalKey(RuntimeModeSchema),
    branch: Schema.optionalKey(Schema.NullOr(Schema.String)),
    databaseType: Schema.optionalKey(DatabaseTypeSchema),
    databaseVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    authentication: Schema.optionalKey(AuthenticationTypeSchema),
    migrationVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    urlBase: Schema.optionalKey(Schema.NullOr(Schema.String)),
    runtimeVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    runtimeName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    startTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    packageVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
    packageAuthor: Schema.optionalKey(Schema.NullOr(Schema.String)),
    packageUpdateMechanism: Schema.optionalKey(UpdateMechanismSchema),
    packageUpdateMechanismMessage: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'appName',
        'instanceName',
        'version',
        'buildTime',
        'isDebug',
        'isProduction',
        'isAdmin',
        'isUserInteractive',
        'startupPath',
        'appData',
        'osName',
        'osVersion',
        'isNetCore',
        'isLinux',
        'isOsx',
        'isWindows',
        'isDocker',
        'mode',
        'branch',
        'databaseType',
        'databaseVersion',
        'authentication',
        'migrationVersion',
        'urlBase',
        'runtimeVersion',
        'runtimeName',
        'startTime',
        'packageVersion',
        'packageAuthor',
        'packageUpdateMechanism',
        'packageUpdateMechanismMessage',
      ].includes(key),
    ),
  ),
)

export type SystemResource = Schema.Schema.Type<typeof SystemResourceSchema>

export const TagDetailsResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    label: Schema.optionalKey(Schema.NullOr(Schema.String)),
    delayProfileIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    importListIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    notificationIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    restrictionIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    indexerIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    downloadClientIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    authorIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'label',
        'delayProfileIds',
        'importListIds',
        'notificationIds',
        'restrictionIds',
        'indexerIds',
        'downloadClientIds',
        'authorIds',
      ].includes(key),
    ),
  ),
)

export type TagDetailsResource = Schema.Schema.Type<typeof TagDetailsResourceSchema>

export const TagResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    label: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'label'].includes(key))),
)

export type TagResource = Schema.Schema.Type<typeof TagResourceSchema>

export const TaskResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    taskName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    interval: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    lastExecution: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastStartTime: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    nextExecution: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastDuration: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'taskName',
        'interval',
        'lastExecution',
        'lastStartTime',
        'nextExecution',
        'lastDuration',
      ].includes(key),
    ),
  ),
)

export type TaskResource = Schema.Schema.Type<typeof TaskResourceSchema>

export const UiConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    firstDayOfWeek: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    calendarWeekColumnHeader: Schema.optionalKey(Schema.NullOr(Schema.String)),
    shortDateFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    longDateFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    timeFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    showRelativeDates: Schema.optionalKey(Schema.Boolean),
    enableColorImpairedMode: Schema.optionalKey(Schema.Boolean),
    uiLanguage: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    theme: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'firstDayOfWeek',
        'calendarWeekColumnHeader',
        'shortDateFormat',
        'longDateFormat',
        'timeFormat',
        'showRelativeDates',
        'enableColorImpairedMode',
        'uiLanguage',
        'theme',
      ].includes(key),
    ),
  ),
)

export type UiConfigResource = Schema.Schema.Type<typeof UiConfigResourceSchema>

export const UpdateChangesSchema = Schema.StructWithRest(
  Schema.Struct({
    new: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    fixed: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['new', 'fixed'].includes(key))),
)

export type UpdateChanges = Schema.Schema.Type<typeof UpdateChangesSchema>

export const UpdateResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    version: Schema.optionalKey(Schema.NullOr(Schema.String)),
    branch: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseDate: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    fileName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    installed: Schema.optionalKey(Schema.Boolean),
    installedOn: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    installable: Schema.optionalKey(Schema.Boolean),
    latest: Schema.optionalKey(Schema.Boolean),
    changes: Schema.optionalKey(UpdateChangesSchema),
    hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'version',
        'branch',
        'releaseDate',
        'fileName',
        'url',
        'installed',
        'installedOn',
        'installable',
        'latest',
        'changes',
        'hash',
      ].includes(key),
    ),
  ),
)

export type UpdateResource = Schema.Schema.Type<typeof UpdateResourceSchema>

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

export const getApiHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ApiInfoResourceSchema),
})

export const getApiV1AuthorHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(AuthorResourceSchema)),
})

export const postApiV1AuthorHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AuthorResourceSchema),
  response: Schema.toStandardSchemaV1(AuthorResourceSchema),
})

export const getApiV1AuthorIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(AuthorResourceSchema),
})

export const putApiV1AuthorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      moveFiles: Schema.String.check(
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
  json: Schema.toStandardSchemaV1(AuthorResourceSchema),
  response: Schema.toStandardSchemaV1(AuthorResourceSchema),
})

export const deleteApiV1AuthorIdHandler = defineHandler({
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      deleteFiles: Schema.String.check(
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
      addImportListExclusion: Schema.String.check(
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

export const putApiV1AuthorEditorHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AuthorEditorResourceSchema),
})

export const deleteApiV1AuthorEditorHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AuthorEditorResourceSchema),
})

export const getApiV1AuthorLookupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ term: Schema.optionalKey(Schema.String) })),
})

export const getApiV1SystemBackupHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(BackupResourceSchema)),
})

export const deleteApiV1SystemBackupIdHandler = defineHandler({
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

export const postApiV1SystemBackupRestoreIdHandler = defineHandler({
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

export const postApiV1SystemBackupRestoreUploadHandler = defineHandler({})

export const getApiV1BlocklistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      sortKey: Schema.optionalKey(Schema.String),
      sortDirection: Schema.optionalKey(SortDirectionSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(BlocklistResourcePagingResourceSchema),
})

export const deleteApiV1BlocklistIdHandler = defineHandler({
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

export const deleteApiV1BlocklistBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BlocklistBulkResourceSchema),
})

export const getApiV1BookHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      bookIds: Schema.optionalKey(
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
      titleSlug: Schema.optionalKey(Schema.String),
      includeAllAuthorBooks: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(Schema.Array(BookResourceSchema)),
})

export const postApiV1BookHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BookResourceSchema),
  response: Schema.toStandardSchemaV1(BookResourceSchema),
})

export const getApiV1BookIdOverviewHandler = defineHandler({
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

export const getApiV1BookIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(BookResourceSchema),
})

export const putApiV1BookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BookResourceSchema),
  response: Schema.toStandardSchemaV1(BookResourceSchema),
})

export const deleteApiV1BookIdHandler = defineHandler({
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      deleteFiles: Schema.String.check(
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
      addImportListExclusion: Schema.String.check(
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

export const putApiV1BookMonitorHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BooksMonitoredResourceSchema),
})

export const putApiV1BookEditorHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BookEditorResourceSchema),
})

export const deleteApiV1BookEditorHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BookEditorResourceSchema),
})

export const getApiV1BookfileHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      bookFileIds: Schema.optionalKey(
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
      bookId: Schema.optionalKey(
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
      unmapped: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(BookFileResourceSchema)),
})

export const getApiV1BookfileIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(BookFileResourceSchema),
})

export const putApiV1BookfileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(BookFileResourceSchema),
  response: Schema.toStandardSchemaV1(BookFileResourceSchema),
})

export const deleteApiV1BookfileIdHandler = defineHandler({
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

export const putApiV1BookfileEditorHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BookFileListResourceSchema),
})

export const deleteApiV1BookfileBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BookFileListResourceSchema),
})

export const getApiV1BookLookupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ term: Schema.optionalKey(Schema.String) })),
})

export const postApiV1BookshelfHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BookshelfResourceSchema),
})

export const getApiV1CalendarHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      unmonitored: Schema.String.check(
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
      includeAuthor: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(Schema.Array(BookResourceSchema)),
})

export const getApiV1CalendarIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(BookResourceSchema),
})

export const getApiV1CommandHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(CommandResourceSchema)),
})

export const postApiV1CommandHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CommandResourceSchema),
  response: Schema.toStandardSchemaV1(CommandResourceSchema),
})

export const getApiV1CommandIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(CommandResourceSchema),
})

export const deleteApiV1CommandIdHandler = defineHandler({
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

export const getApiV1CustomfilterHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(CustomFilterResourceSchema)),
})

export const postApiV1CustomfilterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CustomFilterResourceSchema),
  response: Schema.toStandardSchemaV1(CustomFilterResourceSchema),
})

export const getApiV1CustomfilterIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(CustomFilterResourceSchema),
})

export const putApiV1CustomfilterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(CustomFilterResourceSchema),
  response: Schema.toStandardSchemaV1(CustomFilterResourceSchema),
})

export const deleteApiV1CustomfilterIdHandler = defineHandler({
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

export const getApiV1CustomformatHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(CustomFormatResourceSchema)),
})

export const postApiV1CustomformatHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CustomFormatResourceSchema),
  response: Schema.toStandardSchemaV1(CustomFormatResourceSchema),
})

export const getApiV1CustomformatIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(CustomFormatResourceSchema),
})

export const putApiV1CustomformatIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(CustomFormatResourceSchema),
  response: Schema.toStandardSchemaV1(CustomFormatResourceSchema),
})

export const deleteApiV1CustomformatIdHandler = defineHandler({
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

export const getApiV1CustomformatSchemaHandler = defineHandler({})

export const getApiV1WantedCutoffHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      sortKey: Schema.optionalKey(Schema.String),
      sortDirection: Schema.optionalKey(SortDirectionSchema),
      includeAuthor: Schema.String.check(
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
      monitored: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(BookResourcePagingResourceSchema),
})

export const getApiV1WantedCutoffIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(BookResourceSchema),
})

export const getApiV1DelayprofileHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(DelayProfileResourceSchema)),
})

export const postApiV1DelayprofileHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DelayProfileResourceSchema),
  response: Schema.toStandardSchemaV1(DelayProfileResourceSchema),
})

export const getApiV1DelayprofileIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(DelayProfileResourceSchema),
})

export const putApiV1DelayprofileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(DelayProfileResourceSchema),
  response: Schema.toStandardSchemaV1(DelayProfileResourceSchema),
})

export const deleteApiV1DelayprofileIdHandler = defineHandler({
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

export const putApiV1DelayprofileReorderIdHandler = defineHandler({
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      afterId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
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

export const getApiV1ConfigDevelopmentHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DevelopmentConfigResourceSchema),
})

export const getApiV1ConfigDevelopmentIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(DevelopmentConfigResourceSchema),
})

export const putApiV1ConfigDevelopmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(DevelopmentConfigResourceSchema),
  response: Schema.toStandardSchemaV1(DevelopmentConfigResourceSchema),
})

export const getApiV1DiskspaceHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(DiskSpaceResourceSchema)),
})

export const getApiV1DownloadclientHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(DownloadClientResourceSchema)),
})

export const postApiV1DownloadclientHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceSave: Schema.String.check(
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
  json: Schema.toStandardSchemaV1(DownloadClientResourceSchema),
  response: Schema.toStandardSchemaV1(DownloadClientResourceSchema),
})

export const getApiV1DownloadclientIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(DownloadClientResourceSchema),
})

export const putApiV1DownloadclientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceSave: Schema.String.check(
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
  json: Schema.toStandardSchemaV1(DownloadClientResourceSchema),
  response: Schema.toStandardSchemaV1(DownloadClientResourceSchema),
})

export const deleteApiV1DownloadclientIdHandler = defineHandler({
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

export const putApiV1DownloadclientBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DownloadClientBulkResourceSchema),
  response: Schema.toStandardSchemaV1(DownloadClientResourceSchema),
})

export const deleteApiV1DownloadclientBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DownloadClientBulkResourceSchema),
})

export const getApiV1DownloadclientSchemaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(DownloadClientResourceSchema)),
})

export const postApiV1DownloadclientTestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceTest: Schema.String.check(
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
  json: Schema.toStandardSchemaV1(DownloadClientResourceSchema),
})

export const postApiV1DownloadclientTestallHandler = defineHandler({})

export const postApiV1DownloadclientActionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(DownloadClientResourceSchema),
})

export const getApiV1ConfigDownloadclientHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DownloadClientConfigResourceSchema),
})

export const getApiV1ConfigDownloadclientIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(DownloadClientConfigResourceSchema),
})

export const putApiV1ConfigDownloadclientIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(DownloadClientConfigResourceSchema),
  response: Schema.toStandardSchemaV1(DownloadClientConfigResourceSchema),
})

export const getApiV1EditionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      bookId: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(EditionResourceSchema)),
})

export const getApiV1FilesystemHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      path: Schema.optionalKey(Schema.String),
      includeFiles: Schema.String.check(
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
      allowFoldersWithoutTrailingSlashes: Schema.String.check(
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

export const getApiV1FilesystemTypeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
})

export const getApiV1FilesystemMediafilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
})

export const getApiV1HealthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(HealthResourceSchema)),
})

export const getApiV1HistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      sortKey: Schema.optionalKey(Schema.String),
      sortDirection: Schema.optionalKey(SortDirectionSchema),
      includeAuthor: Schema.optionalKey(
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
      includeBook: Schema.optionalKey(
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
      eventType: Schema.optionalKey(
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
      bookId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      downloadId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(HistoryResourcePagingResourceSchema),
})

export const getApiV1HistorySinceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      eventType: Schema.optionalKey(EntityHistoryEventTypeSchema),
      includeAuthor: Schema.String.check(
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
      includeBook: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(Schema.Array(HistoryResourceSchema)),
})

export const getApiV1HistoryAuthorHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      bookId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      eventType: Schema.optionalKey(EntityHistoryEventTypeSchema),
      includeAuthor: Schema.String.check(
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
      includeBook: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(Schema.Array(HistoryResourceSchema)),
})

export const postApiV1HistoryFailedIdHandler = defineHandler({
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

export const getApiV1ConfigHostHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HostConfigResourceSchema),
})

export const getApiV1ConfigHostIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(HostConfigResourceSchema),
})

export const putApiV1ConfigHostIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(HostConfigResourceSchema),
  response: Schema.toStandardSchemaV1(HostConfigResourceSchema),
})

export const getApiV1ImportlistHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ImportListResourceSchema)),
})

export const postApiV1ImportlistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceSave: Schema.String.check(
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
  json: Schema.toStandardSchemaV1(ImportListResourceSchema),
  response: Schema.toStandardSchemaV1(ImportListResourceSchema),
})

export const getApiV1ImportlistIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ImportListResourceSchema),
})

export const putApiV1ImportlistIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceSave: Schema.String.check(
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
  json: Schema.toStandardSchemaV1(ImportListResourceSchema),
  response: Schema.toStandardSchemaV1(ImportListResourceSchema),
})

export const deleteApiV1ImportlistIdHandler = defineHandler({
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

export const putApiV1ImportlistBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ImportListBulkResourceSchema),
  response: Schema.toStandardSchemaV1(ImportListResourceSchema),
})

export const deleteApiV1ImportlistBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ImportListBulkResourceSchema),
})

export const getApiV1ImportlistSchemaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ImportListResourceSchema)),
})

export const postApiV1ImportlistTestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceTest: Schema.String.check(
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
  json: Schema.toStandardSchemaV1(ImportListResourceSchema),
})

export const postApiV1ImportlistTestallHandler = defineHandler({})

export const postApiV1ImportlistActionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(ImportListResourceSchema),
})

export const getApiV1ImportlistexclusionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ImportListExclusionResourceSchema)),
})

export const postApiV1ImportlistexclusionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ImportListExclusionResourceSchema),
  response: Schema.toStandardSchemaV1(ImportListExclusionResourceSchema),
})

export const getApiV1ImportlistexclusionIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ImportListExclusionResourceSchema),
})

export const putApiV1ImportlistexclusionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(ImportListExclusionResourceSchema),
  response: Schema.toStandardSchemaV1(ImportListExclusionResourceSchema),
})

export const deleteApiV1ImportlistexclusionIdHandler = defineHandler({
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

export const getApiV1IndexerHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(IndexerResourceSchema)),
})

export const postApiV1IndexerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceSave: Schema.String.check(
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
  json: Schema.toStandardSchemaV1(IndexerResourceSchema),
  response: Schema.toStandardSchemaV1(IndexerResourceSchema),
})

export const getApiV1IndexerIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(IndexerResourceSchema),
})

export const putApiV1IndexerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceSave: Schema.String.check(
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
  json: Schema.toStandardSchemaV1(IndexerResourceSchema),
  response: Schema.toStandardSchemaV1(IndexerResourceSchema),
})

export const deleteApiV1IndexerIdHandler = defineHandler({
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

export const putApiV1IndexerBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(IndexerBulkResourceSchema),
  response: Schema.toStandardSchemaV1(IndexerResourceSchema),
})

export const deleteApiV1IndexerBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(IndexerBulkResourceSchema),
})

export const getApiV1IndexerSchemaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(IndexerResourceSchema)),
})

export const postApiV1IndexerTestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceTest: Schema.String.check(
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
  json: Schema.toStandardSchemaV1(IndexerResourceSchema),
})

export const postApiV1IndexerTestallHandler = defineHandler({})

export const postApiV1IndexerActionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(IndexerResourceSchema),
})

export const getApiV1ConfigIndexerHandler = defineHandler({
  response: Schema.toStandardSchemaV1(IndexerConfigResourceSchema),
})

export const getApiV1ConfigIndexerIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(IndexerConfigResourceSchema),
})

export const putApiV1ConfigIndexerIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(IndexerConfigResourceSchema),
  response: Schema.toStandardSchemaV1(IndexerConfigResourceSchema),
})

export const getApiV1IndexerflagHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(IndexerFlagResourceSchema)),
})

export const getApiV1LanguageHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LanguageResourceSchema)),
})

export const getApiV1LanguageIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(LanguageResourceSchema),
})

export const getApiV1LocalizationHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.String),
})

export const getApiV1LogHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      sortKey: Schema.optionalKey(Schema.String),
      sortDirection: Schema.optionalKey(SortDirectionSchema),
      level: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(LogResourcePagingResourceSchema),
})

export const getApiV1LogFileHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LogFileResourceSchema)),
})

export const getApiV1LogFileFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ filename: Schema.String.check(Schema.isPattern(/[-.a-zA-Z0-9]+?\.txt/)) }),
  ),
})

export const getApiV1ManualimportHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.optionalKey(Schema.String),
      downloadId: Schema.optionalKey(Schema.String),
      authorId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      filterExistingFiles: Schema.String.check(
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
      replaceExistingFiles: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(Schema.Array(ManualImportResourceSchema)),
})

export const postApiV1ManualimportHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(ManualImportUpdateResourceSchema)),
})

export const getApiV1MediacoverAuthorAuthorIdFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
      filename: Schema.String.check(Schema.isPattern(/(.+)\.(jpg|png|gif)/)),
    }),
  ),
})

export const getApiV1MediacoverBookBookIdFilenameHandler = defineHandler({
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
      filename: Schema.String.check(Schema.isPattern(/(.+)\.(jpg|png|gif)/)),
    }),
  ),
})

export const getApiV1ConfigMediamanagementHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MediaManagementConfigResourceSchema),
})

export const getApiV1ConfigMediamanagementIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(MediaManagementConfigResourceSchema),
})

export const putApiV1ConfigMediamanagementIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(MediaManagementConfigResourceSchema),
  response: Schema.toStandardSchemaV1(MediaManagementConfigResourceSchema),
})

export const getApiV1MetadataHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(MetadataResourceSchema)),
})

export const postApiV1MetadataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceSave: Schema.String.check(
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
  json: Schema.toStandardSchemaV1(MetadataResourceSchema),
  response: Schema.toStandardSchemaV1(MetadataResourceSchema),
})

export const getApiV1MetadataIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(MetadataResourceSchema),
})

export const putApiV1MetadataIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceSave: Schema.String.check(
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
  json: Schema.toStandardSchemaV1(MetadataResourceSchema),
  response: Schema.toStandardSchemaV1(MetadataResourceSchema),
})

export const deleteApiV1MetadataIdHandler = defineHandler({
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

export const getApiV1MetadataSchemaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(MetadataResourceSchema)),
})

export const postApiV1MetadataTestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceTest: Schema.String.check(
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
  json: Schema.toStandardSchemaV1(MetadataResourceSchema),
})

export const postApiV1MetadataTestallHandler = defineHandler({})

export const postApiV1MetadataActionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(MetadataResourceSchema),
})

export const getApiV1MetadataprofileHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(MetadataProfileResourceSchema)),
})

export const postApiV1MetadataprofileHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MetadataProfileResourceSchema),
  response: Schema.toStandardSchemaV1(MetadataProfileResourceSchema),
})

export const getApiV1MetadataprofileIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(MetadataProfileResourceSchema),
})

export const putApiV1MetadataprofileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(MetadataProfileResourceSchema),
  response: Schema.toStandardSchemaV1(MetadataProfileResourceSchema),
})

export const deleteApiV1MetadataprofileIdHandler = defineHandler({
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

export const getApiV1MetadataprofileSchemaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MetadataProfileResourceSchema),
})

export const getApiV1ConfigMetadataproviderHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MetadataProviderConfigResourceSchema),
})

export const getApiV1ConfigMetadataproviderIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(MetadataProviderConfigResourceSchema),
})

export const putApiV1ConfigMetadataproviderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(MetadataProviderConfigResourceSchema),
  response: Schema.toStandardSchemaV1(MetadataProviderConfigResourceSchema),
})

export const getApiV1WantedMissingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      sortKey: Schema.optionalKey(Schema.String),
      sortDirection: Schema.optionalKey(SortDirectionSchema),
      includeAuthor: Schema.String.check(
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
      monitored: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(BookResourcePagingResourceSchema),
})

export const getApiV1WantedMissingIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(BookResourceSchema),
})

export const getApiV1ConfigNamingHandler = defineHandler({
  response: Schema.toStandardSchemaV1(NamingConfigResourceSchema),
})

export const getApiV1ConfigNamingIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(NamingConfigResourceSchema),
})

export const putApiV1ConfigNamingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(NamingConfigResourceSchema),
  response: Schema.toStandardSchemaV1(NamingConfigResourceSchema),
})

export const getApiV1ConfigNamingExamplesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      renameBooks: Schema.optionalKey(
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
      replaceIllegalCharacters: Schema.optionalKey(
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
      colonReplacementFormat: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      standardBookFormat: Schema.optionalKey(Schema.String),
      authorFolderFormat: Schema.optionalKey(Schema.String),
      includeAuthorName: Schema.optionalKey(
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
      includeBookTitle: Schema.optionalKey(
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
      includeQuality: Schema.optionalKey(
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
      replaceSpaces: Schema.optionalKey(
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
      separator: Schema.optionalKey(Schema.String),
      numberStyle: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      resourceName: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiV1NotificationHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(NotificationResourceSchema)),
})

export const postApiV1NotificationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceSave: Schema.String.check(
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
  json: Schema.toStandardSchemaV1(NotificationResourceSchema),
  response: Schema.toStandardSchemaV1(NotificationResourceSchema),
})

export const getApiV1NotificationIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(NotificationResourceSchema),
})

export const putApiV1NotificationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceSave: Schema.String.check(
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
  json: Schema.toStandardSchemaV1(NotificationResourceSchema),
  response: Schema.toStandardSchemaV1(NotificationResourceSchema),
})

export const deleteApiV1NotificationIdHandler = defineHandler({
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

export const getApiV1NotificationSchemaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(NotificationResourceSchema)),
})

export const postApiV1NotificationTestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      forceTest: Schema.String.check(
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
  json: Schema.toStandardSchemaV1(NotificationResourceSchema),
})

export const postApiV1NotificationTestallHandler = defineHandler({})

export const postApiV1NotificationActionNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(NotificationResourceSchema),
})

export const getApiV1ParseHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ title: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(ParseResourceSchema),
})

export const getApiV1QualitydefinitionIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(QualityDefinitionResourceSchema),
})

export const putApiV1QualitydefinitionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(QualityDefinitionResourceSchema),
  response: Schema.toStandardSchemaV1(QualityDefinitionResourceSchema),
})

export const getApiV1QualitydefinitionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(QualityDefinitionResourceSchema)),
})

export const putApiV1QualitydefinitionUpdateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(QualityDefinitionResourceSchema)),
})

export const getApiV1QualityprofileHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(QualityProfileResourceSchema)),
})

export const postApiV1QualityprofileHandler = defineHandler({
  json: Schema.toStandardSchemaV1(QualityProfileResourceSchema),
  response: Schema.toStandardSchemaV1(QualityProfileResourceSchema),
})

export const getApiV1QualityprofileIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(QualityProfileResourceSchema),
})

export const putApiV1QualityprofileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(QualityProfileResourceSchema),
  response: Schema.toStandardSchemaV1(QualityProfileResourceSchema),
})

export const deleteApiV1QualityprofileIdHandler = defineHandler({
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

export const getApiV1QualityprofileSchemaHandler = defineHandler({
  response: Schema.toStandardSchemaV1(QualityProfileResourceSchema),
})

export const deleteApiV1QueueIdHandler = defineHandler({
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      removeFromClient: Schema.String.check(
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
      blocklist: Schema.String.check(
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
      skipRedownload: Schema.String.check(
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
      changeCategory: Schema.String.check(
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

export const deleteApiV1QueueBulkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      removeFromClient: Schema.String.check(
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
      blocklist: Schema.String.check(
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
      skipRedownload: Schema.String.check(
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
      changeCategory: Schema.String.check(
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
  json: Schema.toStandardSchemaV1(QueueBulkResourceSchema),
})

export const getApiV1QueueHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      sortKey: Schema.optionalKey(Schema.String),
      sortDirection: Schema.optionalKey(SortDirectionSchema),
      includeUnknownAuthorItems: Schema.String.check(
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
      includeAuthor: Schema.String.check(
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
      includeBook: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(QueueResourcePagingResourceSchema),
})

export const postApiV1QueueGrabIdHandler = defineHandler({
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

export const postApiV1QueueGrabBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(QueueBulkResourceSchema),
})

export const getApiV1QueueDetailsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      bookIds: Schema.optionalKey(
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
      includeAuthor: Schema.String.check(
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
      includeBook: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(Schema.Array(QueueResourceSchema)),
})

export const getApiV1QueueStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(QueueStatusResourceSchema),
})

export const getApiV1ReleaseHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      bookId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      authorId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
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
  response: Schema.toStandardSchemaV1(Schema.Array(ReleaseResourceSchema)),
})

export const postApiV1ReleaseHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReleaseResourceSchema),
  response: Schema.toStandardSchemaV1(ReleaseResourceSchema),
})

export const getApiV1ReleaseprofileHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ReleaseProfileResourceSchema)),
})

export const postApiV1ReleaseprofileHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReleaseProfileResourceSchema),
  response: Schema.toStandardSchemaV1(ReleaseProfileResourceSchema),
})

export const getApiV1ReleaseprofileIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ReleaseProfileResourceSchema),
})

export const putApiV1ReleaseprofileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(ReleaseProfileResourceSchema),
  response: Schema.toStandardSchemaV1(ReleaseProfileResourceSchema),
})

export const deleteApiV1ReleaseprofileIdHandler = defineHandler({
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

export const postApiV1ReleasePushHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReleaseResourceSchema),
  response: Schema.toStandardSchemaV1(ReleaseResourceSchema),
})

export const getApiV1RemotepathmappingHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(RemotePathMappingResourceSchema)),
})

export const postApiV1RemotepathmappingHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RemotePathMappingResourceSchema),
  response: Schema.toStandardSchemaV1(RemotePathMappingResourceSchema),
})

export const getApiV1RemotepathmappingIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(RemotePathMappingResourceSchema),
})

export const putApiV1RemotepathmappingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(RemotePathMappingResourceSchema),
  response: Schema.toStandardSchemaV1(RemotePathMappingResourceSchema),
})

export const deleteApiV1RemotepathmappingIdHandler = defineHandler({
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

export const getApiV1RenameHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      bookId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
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
  response: Schema.toStandardSchemaV1(Schema.Array(RenameBookResourceSchema)),
})

export const getApiV1RetagHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      bookId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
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
  response: Schema.toStandardSchemaV1(Schema.Array(RetagBookResourceSchema)),
})

export const getApiV1RootfolderHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(RootFolderResourceSchema)),
})

export const postApiV1RootfolderHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RootFolderResourceSchema),
  response: Schema.toStandardSchemaV1(RootFolderResourceSchema),
})

export const getApiV1RootfolderIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(RootFolderResourceSchema),
})

export const putApiV1RootfolderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(RootFolderResourceSchema),
  response: Schema.toStandardSchemaV1(RootFolderResourceSchema),
})

export const deleteApiV1RootfolderIdHandler = defineHandler({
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

export const getApiV1SearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ term: Schema.optionalKey(Schema.String) })),
})

export const getApiV1SeriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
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
  response: Schema.toStandardSchemaV1(Schema.Array(SeriesResourceSchema)),
})

export const getApiV1SystemStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SystemResourceSchema),
})

export const getApiV1SystemRoutesHandler = defineHandler({})

export const getApiV1SystemRoutesDuplicateHandler = defineHandler({})

export const postApiV1SystemShutdownHandler = defineHandler({})

export const postApiV1SystemRestartHandler = defineHandler({})

export const getApiV1TagHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TagResourceSchema)),
})

export const postApiV1TagHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TagResourceSchema),
  response: Schema.toStandardSchemaV1(TagResourceSchema),
})

export const getApiV1TagIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(TagResourceSchema),
})

export const putApiV1TagIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(TagResourceSchema),
  response: Schema.toStandardSchemaV1(TagResourceSchema),
})

export const deleteApiV1TagIdHandler = defineHandler({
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

export const getApiV1TagDetailHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TagDetailsResourceSchema)),
})

export const getApiV1TagDetailIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(TagDetailsResourceSchema),
})

export const getApiV1SystemTaskHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TaskResourceSchema)),
})

export const getApiV1SystemTaskIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(TaskResourceSchema),
})

export const getApiV1ConfigUiIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(UiConfigResourceSchema),
})

export const putApiV1ConfigUiIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UiConfigResourceSchema),
  response: Schema.toStandardSchemaV1(UiConfigResourceSchema),
})

export const getApiV1ConfigUiHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UiConfigResourceSchema),
})

export const getApiV1UpdateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(UpdateResourceSchema)),
})

export const getApiV1LogFileUpdateHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LogFileResourceSchema)),
})

export const getApiV1LogFileUpdateFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ filename: Schema.String.check(Schema.isPattern(/[-.a-zA-Z0-9]+?\.txt/)) }),
  ),
})

export const getLoginHandler = defineHandler({})

export const postLoginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ returnUrl: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.optionalKey(Schema.String),
      password: Schema.optionalKey(Schema.String),
      rememberMe: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getLogoutHandler = defineHandler({})

export const getFeedV1CalendarReadarrIcsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pastDays: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(7))),
      futureDays: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(28))),
      tagList: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
      unmonitored: Schema.String.check(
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

export const getPingHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PingResourceSchema),
})

export const headPingHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PingResourceSchema),
})

export const getContentPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ path: Schema.String.check(Schema.isPattern(/^(?!\/*api\/).*/)) }),
  ),
})

export const getHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
})

export const getPathHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ path: Schema.String.check(Schema.isPattern(/^(?!(api|feed)\/).*/)) }),
  ),
})
