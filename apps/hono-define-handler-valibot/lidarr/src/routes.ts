import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AlbumAddTypeSchema = v.picklist(['automatic', 'manual'])

export type AlbumAddType = v.InferOutput<typeof AlbumAddTypeSchema>

export const AddAlbumOptionsSchema = v.partial(
  v.strictObject({ addType: AlbumAddTypeSchema, searchForNewAlbum: v.boolean() }),
)

export type AddAlbumOptions = v.InferOutput<typeof AddAlbumOptionsSchema>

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

export const AddArtistOptionsSchema = v.partial(
  v.strictObject({
    monitor: MonitorTypesSchema,
    albumsToMonitor: v.nullable(v.array(v.string())),
    monitored: v.boolean(),
    searchForMissingAlbums: v.boolean(),
  }),
)

export type AddArtistOptions = v.InferOutput<typeof AddArtistOptionsSchema>

export const MediumResourceSchema = v.partial(
  v.strictObject({
    mediumNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    mediumName: v.nullable(v.string()),
    mediumFormat: v.nullable(v.string()),
  }),
)

export type MediumResource = v.InferOutput<typeof MediumResourceSchema>

export const AlbumReleaseResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    albumId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    foreignReleaseId: v.nullable(v.string()),
    title: v.nullable(v.string()),
    status: v.nullable(v.string()),
    duration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    trackCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    media: v.nullable(v.array(MediumResourceSchema)),
    mediumCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
    disambiguation: v.nullable(v.string()),
    country: v.nullable(v.array(v.string())),
    label: v.nullable(v.array(v.string())),
    format: v.nullable(v.string()),
    monitored: v.boolean(),
  }),
)

export type AlbumReleaseResource = v.InferOutput<typeof AlbumReleaseResourceSchema>

export const RatingsSchema = v.partial(
  v.strictObject({
    votes: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    value: v.number(),
  }),
)

export type Ratings = v.InferOutput<typeof RatingsSchema>

export const ArtistStatusTypeSchema = v.picklist(['continuing', 'ended', 'deleted'])

export type ArtistStatusType = v.InferOutput<typeof ArtistStatusTypeSchema>

export const LinksSchema = v.partial(
  v.strictObject({ url: v.nullable(v.string()), name: v.nullable(v.string()) }),
)

export type Links = v.InferOutput<typeof LinksSchema>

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

export const MemberSchema = v.partial(
  v.strictObject({
    name: v.nullable(v.string()),
    instrument: v.nullable(v.string()),
    images: v.nullable(v.array(MediaCoverSchema)),
  }),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const NewItemMonitorTypesSchema = v.picklist(['all', 'none', 'new'])

export type NewItemMonitorTypes = v.InferOutput<typeof NewItemMonitorTypesSchema>

export const ArtistStatisticsResourceSchema = v.partial(
  v.strictObject({
    albumCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    trackFileCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    trackCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalTrackCount: v.pipe(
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
    percentOfTracks: v.pipe(v.number(), v.metadata({ readOnly: true })),
  }),
)

export type ArtistStatisticsResource = v.InferOutput<typeof ArtistStatisticsResourceSchema>

export const AlbumStatisticsResourceSchema = v.partial(
  v.strictObject({
    trackFileCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    trackCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    totalTrackCount: v.pipe(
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
    percentOfTracks: v.pipe(v.number(), v.metadata({ readOnly: true })),
  }),
)

export type AlbumStatisticsResource = v.InferOutput<typeof AlbumStatisticsResourceSchema>

type AlbumResourceType = {
  id?: number | undefined
  title?: (string | null) | undefined
  disambiguation?: (string | null) | undefined
  overview?: (string | null) | undefined
  artistId?: number | undefined
  foreignAlbumId?: (string | null) | undefined
  monitored?: boolean | undefined
  anyReleaseOk?: boolean | undefined
  profileId?: number | undefined
  duration?: number | undefined
  albumType?: (string | null) | undefined
  secondaryTypes?: (string[] | null) | undefined
  mediumCount?: number | undefined
  ratings?: v.InferOutput<typeof RatingsSchema> | undefined
  releaseDate?: (string | null) | undefined
  releases?: (v.InferOutput<typeof AlbumReleaseResourceSchema>[] | null) | undefined
  genres?: (string[] | null) | undefined
  media?: (v.InferOutput<typeof MediumResourceSchema>[] | null) | undefined
  artist?: v.InferOutput<typeof ArtistResourceSchema> | undefined
  images?: (v.InferOutput<typeof MediaCoverSchema>[] | null) | undefined
  links?: (v.InferOutput<typeof LinksSchema>[] | null) | undefined
  lastSearchTime?: (string | null) | undefined
  statistics?: v.InferOutput<typeof AlbumStatisticsResourceSchema> | undefined
  addOptions?: v.InferOutput<typeof AddAlbumOptionsSchema> | undefined
  remoteCover?: (string | null) | undefined
}

export const AlbumResourceSchema: v.GenericSchema<AlbumResourceType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    title: v.nullable(v.string()),
    disambiguation: v.nullable(v.string()),
    overview: v.nullable(v.string()),
    artistId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    foreignAlbumId: v.nullable(v.string()),
    monitored: v.boolean(),
    anyReleaseOk: v.boolean(),
    profileId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    duration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    albumType: v.nullable(v.string()),
    secondaryTypes: v.nullable(v.array(v.string())),
    mediumCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
    ratings: RatingsSchema,
    releaseDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    releases: v.nullable(v.array(AlbumReleaseResourceSchema)),
    genres: v.nullable(v.array(v.string())),
    media: v.nullable(v.array(MediumResourceSchema)),
    artist: v.lazy(() => ArtistResourceSchema),
    images: v.nullable(v.array(MediaCoverSchema)),
    links: v.nullable(v.array(LinksSchema)),
    lastSearchTime: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    statistics: AlbumStatisticsResourceSchema,
    addOptions: AddAlbumOptionsSchema,
    remoteCover: v.nullable(v.string()),
  }),
)

export type AlbumResource = v.InferOutput<typeof AlbumResourceSchema>

type ArtistResourceType = {
  id?: number | undefined
  status?: v.InferOutput<typeof ArtistStatusTypeSchema> | undefined
  ended?: boolean | undefined
  artistName?: (string | null) | undefined
  foreignArtistId?: (string | null) | undefined
  mbId?: (string | null) | undefined
  tadbId?: number | undefined
  discogsId?: number | undefined
  allMusicId?: (string | null) | undefined
  overview?: (string | null) | undefined
  artistType?: (string | null) | undefined
  disambiguation?: (string | null) | undefined
  links?: (v.InferOutput<typeof LinksSchema>[] | null) | undefined
  nextAlbum?: v.InferOutput<typeof AlbumResourceSchema> | undefined
  lastAlbum?: v.InferOutput<typeof AlbumResourceSchema> | undefined
  images?: (v.InferOutput<typeof MediaCoverSchema>[] | null) | undefined
  members?: (v.InferOutput<typeof MemberSchema>[] | null) | undefined
  remotePoster?: (string | null) | undefined
  path?: (string | null) | undefined
  qualityProfileId?: number | undefined
  metadataProfileId?: number | undefined
  monitored?: boolean | undefined
  monitorNewItems?: v.InferOutput<typeof NewItemMonitorTypesSchema> | undefined
  rootFolderPath?: (string | null) | undefined
  folder?: (string | null) | undefined
  genres?: (string[] | null) | undefined
  cleanName?: (string | null) | undefined
  sortName?: (string | null) | undefined
  tags?: (number[] | null) | undefined
  added?: string | undefined
  addOptions?: v.InferOutput<typeof AddArtistOptionsSchema> | undefined
  ratings?: v.InferOutput<typeof RatingsSchema> | undefined
  statistics?: v.InferOutput<typeof ArtistStatisticsResourceSchema> | undefined
}

export const ArtistResourceSchema: v.GenericSchema<ArtistResourceType> = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    status: ArtistStatusTypeSchema,
    ended: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
    artistName: v.nullable(v.string()),
    foreignArtistId: v.nullable(v.string()),
    mbId: v.nullable(v.string()),
    tadbId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    discogsId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    allMusicId: v.nullable(v.string()),
    overview: v.nullable(v.string()),
    artistType: v.nullable(v.string()),
    disambiguation: v.nullable(v.string()),
    links: v.nullable(v.array(LinksSchema)),
    nextAlbum: v.lazy(() => AlbumResourceSchema),
    lastAlbum: v.lazy(() => AlbumResourceSchema),
    images: v.nullable(v.array(MediaCoverSchema)),
    members: v.nullable(v.array(MemberSchema)),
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
    addOptions: AddArtistOptionsSchema,
    ratings: RatingsSchema,
    statistics: ArtistStatisticsResourceSchema,
  }),
)

export type ArtistResource = v.InferOutput<typeof ArtistResourceSchema>

export const SortDirectionSchema = v.picklist(['default', 'ascending', 'descending'])

export type SortDirection = v.InferOutput<typeof SortDirectionSchema>

export const AlbumResourcePagingResourceSchema = v.partial(
  v.strictObject({
    page: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pageSize: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    sortKey: v.nullable(v.string()),
    sortDirection: SortDirectionSchema,
    totalRecords: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    records: v.nullable(v.array(AlbumResourceSchema)),
  }),
)

export type AlbumResourcePagingResource = v.InferOutput<typeof AlbumResourcePagingResourceSchema>

export const AlbumStudioArtistResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    monitored: v.nullable(v.boolean()),
    albums: v.nullable(v.array(AlbumResourceSchema)),
  }),
)

export type AlbumStudioArtistResource = v.InferOutput<typeof AlbumStudioArtistResourceSchema>

export const MonitoringOptionsSchema = v.partial(
  v.strictObject({
    monitor: MonitorTypesSchema,
    albumsToMonitor: v.nullable(v.array(v.string())),
    monitored: v.boolean(),
  }),
)

export type MonitoringOptions = v.InferOutput<typeof MonitoringOptionsSchema>

export const AlbumStudioResourceSchema = v.partial(
  v.strictObject({
    artist: v.nullable(v.array(AlbumStudioArtistResourceSchema)),
    monitoringOptions: MonitoringOptionsSchema,
    monitorNewItems: NewItemMonitorTypesSchema,
  }),
)

export type AlbumStudioResource = v.InferOutput<typeof AlbumStudioResourceSchema>

export const AlbumsMonitoredResourceSchema = v.partial(
  v.strictObject({
    albumIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    monitored: v.boolean(),
  }),
)

export type AlbumsMonitoredResource = v.InferOutput<typeof AlbumsMonitoredResourceSchema>

export const AllowFingerprintingSchema = v.picklist(['never', 'newFiles', 'allFiles'])

export type AllowFingerprinting = v.InferOutput<typeof AllowFingerprintingSchema>

export const ApplyTagsSchema = v.picklist(['add', 'remove', 'replace'])

export type ApplyTags = v.InferOutput<typeof ApplyTagsSchema>

export const ArtistEditorResourceSchema = v.partial(
  v.strictObject({
    artistIds: v.nullable(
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
    addImportListExclusion: v.boolean(),
  }),
)

export type ArtistEditorResource = v.InferOutput<typeof ArtistEditorResourceSchema>

export const ArtistTitleInfoSchema = v.partial(
  v.strictObject({
    title: v.nullable(v.string()),
    titleWithoutYear: v.nullable(v.string()),
    year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ArtistTitleInfo = v.InferOutput<typeof ArtistTitleInfoSchema>

export const AuthenticationRequiredTypeSchema = v.picklist(['enabled', 'disabledForLocalAddresses'])

export type AuthenticationRequiredType = v.InferOutput<typeof AuthenticationRequiredTypeSchema>

export const AuthenticationTypeSchema = v.picklist(['none', 'basic', 'forms', 'external'])

export type AuthenticationType = v.InferOutput<typeof AuthenticationTypeSchema>

export const SelectOptionSchema = v.partial(
  v.strictObject({
    value: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    hint: v.nullable(v.string()),
  }),
)

export type SelectOption = v.InferOutput<typeof SelectOptionSchema>

export const PrivacyLevelSchema = v.picklist(['normal', 'password', 'apiKey', 'userName'])

export type PrivacyLevel = v.InferOutput<typeof PrivacyLevelSchema>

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
    privacy: PrivacyLevelSchema,
    placeholder: v.nullable(v.string()),
    isFloat: v.boolean(),
  }),
)

export type Field = v.InferOutput<typeof FieldSchema>

export const AutoTaggingSpecificationSchemaSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    implementation: v.nullable(v.string()),
    implementationName: v.nullable(v.string()),
    negate: v.boolean(),
    required: v.boolean(),
    fields: v.nullable(v.array(FieldSchema)),
  }),
)

export type AutoTaggingSpecificationSchema = v.InferOutput<
  typeof AutoTaggingSpecificationSchemaSchema
>

export const AutoTaggingResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    removeTagsAutomatically: v.boolean(),
    tags: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    specifications: v.nullable(v.array(AutoTaggingSpecificationSchemaSchema)),
  }),
)

export type AutoTaggingResource = v.InferOutput<typeof AutoTaggingResourceSchema>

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

export const QualitySchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type Quality = v.InferOutput<typeof QualitySchema>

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
    artistId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    albumIds: v.nullable(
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
    artist: ArtistResourceSchema,
  }),
)

export type BlocklistResource = v.InferOutput<typeof BlocklistResourceSchema>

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

export const CustomFormatBulkResourceSchema = v.partial(
  v.strictObject({
    ids: v.nullable(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    includeCustomFormatWhenRenaming: v.nullable(v.boolean()),
  }),
)

export type CustomFormatBulkResource = v.InferOutput<typeof CustomFormatBulkResourceSchema>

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
  'artistFolderImported',
  'trackFileImported',
  'downloadFailed',
  'trackFileDeleted',
  'trackFileRenamed',
  'albumImportIncomplete',
  'downloadImported',
  'trackFileRetagged',
  'downloadIgnored',
])

export type EntityHistoryEventType = v.InferOutput<typeof EntityHistoryEventTypeSchema>

export const FileDateTypeSchema = v.picklist(['none', 'albumReleaseDate'])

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

export const ParsedTrackInfoSchema = v.partial(
  v.strictObject({
    title: v.nullable(v.string()),
    cleanTitle: v.nullable(v.string()),
    artistTitle: v.nullable(v.string()),
    albumTitle: v.nullable(v.string()),
    artistTitleInfo: ArtistTitleInfoSchema,
    artistMBId: v.nullable(v.string()),
    albumMBId: v.nullable(v.string()),
    releaseMBId: v.nullable(v.string()),
    recordingMBId: v.nullable(v.string()),
    trackMBId: v.nullable(v.string()),
    discNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    discCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    country: IsoCountrySchema,
    year: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    label: v.nullable(v.string()),
    catalogNumber: v.nullable(v.string()),
    disambiguation: v.nullable(v.string()),
    duration: v.string(),
    quality: QualityModelSchema,
    mediaInfo: MediaInfoModelSchema,
    trackNumbers: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    releaseGroup: v.nullable(v.string()),
    releaseHash: v.nullable(v.string()),
  }),
)

export type ParsedTrackInfo = v.InferOutput<typeof ParsedTrackInfoSchema>

export const TrackFileResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    artistId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    albumId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    sceneName: v.nullable(v.string()),
    releaseGroup: v.nullable(v.string()),
    quality: QualityModelSchema,
    qualityWeight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    customFormats: v.nullable(v.array(CustomFormatResourceSchema)),
    customFormatScore: v.pipe(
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
)

export type TrackFileResource = v.InferOutput<typeof TrackFileResourceSchema>

export const TrackResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    artistId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    foreignTrackId: v.nullable(v.string()),
    foreignRecordingId: v.nullable(v.string()),
    trackFileId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    albumId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    explicit: v.boolean(),
    absoluteTrackNumber: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    trackNumber: v.nullable(v.string()),
    title: v.nullable(v.string()),
    duration: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    trackFile: TrackFileResourceSchema,
    mediumNumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    hasFile: v.boolean(),
    artist: ArtistResourceSchema,
    ratings: RatingsSchema,
  }),
)

export type TrackResource = v.InferOutput<typeof TrackResourceSchema>

export const HistoryResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    albumId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    artistId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    trackId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    album: AlbumResourceSchema,
    artist: ArtistResourceSchema,
    track: TrackResourceSchema,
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
    logSizeLimit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
  }),
)

export type ImportListBulkResource = v.InferOutput<typeof ImportListBulkResourceSchema>

export const ImportListExclusionResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    foreignId: v.nullable(v.string()),
    artistName: v.nullable(v.string()),
  }),
)

export type ImportListExclusionResource = v.InferOutput<typeof ImportListExclusionResourceSchema>

export const ImportListMonitorTypeSchema = v.picklist(['none', 'specificAlbum', 'entireArtist'])

export type ImportListMonitorType = v.InferOutput<typeof ImportListMonitorTypeSchema>

export const ImportListTypeSchema = v.picklist([
  'program',
  'spotify',
  'lastFm',
  'other',
  'advanced',
])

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

export const LocalizationResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    strings: v.nullable(v.record(v.string(), v.nullable(v.string()))),
  }),
)

export type LocalizationResource = v.InferOutput<typeof LocalizationResourceSchema>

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
    artist: ArtistResourceSchema,
    album: AlbumResourceSchema,
    albumReleaseId: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    tracks: v.nullable(v.array(TrackResourceSchema)),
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
    artistId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    albumId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    albumReleaseId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    tracks: v.nullable(v.array(TrackResourceSchema)),
    trackIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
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
    autoUnmonitorPreviouslyDownloadedTracks: v.boolean(),
    recycleBin: v.nullable(v.string()),
    recycleBinCleanupDays: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    downloadPropersAndRepacks: ProperDownloadTypesSchema,
    createEmptyArtistFolders: v.boolean(),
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
    enableMediaInfo: v.boolean(),
    useScriptImport: v.boolean(),
    scriptImportPath: v.nullable(v.string()),
    importExtraFiles: v.boolean(),
    extraFileExtensions: v.nullable(v.string()),
  }),
)

export type MediaManagementConfigResource = v.InferOutput<
  typeof MediaManagementConfigResourceSchema
>

export const PrimaryAlbumTypeSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type PrimaryAlbumType = v.InferOutput<typeof PrimaryAlbumTypeSchema>

export const ProfilePrimaryAlbumTypeItemResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    albumType: PrimaryAlbumTypeSchema,
    allowed: v.boolean(),
  }),
)

export type ProfilePrimaryAlbumTypeItemResource = v.InferOutput<
  typeof ProfilePrimaryAlbumTypeItemResourceSchema
>

export const SecondaryAlbumTypeSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type SecondaryAlbumType = v.InferOutput<typeof SecondaryAlbumTypeSchema>

export const ProfileSecondaryAlbumTypeItemResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    albumType: SecondaryAlbumTypeSchema,
    allowed: v.boolean(),
  }),
)

export type ProfileSecondaryAlbumTypeItemResource = v.InferOutput<
  typeof ProfileSecondaryAlbumTypeItemResourceSchema
>

export const ReleaseStatusSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
  }),
)

export type ReleaseStatus = v.InferOutput<typeof ReleaseStatusSchema>

export const ProfileReleaseStatusItemResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    releaseStatus: ReleaseStatusSchema,
    allowed: v.boolean(),
  }),
)

export type ProfileReleaseStatusItemResource = v.InferOutput<
  typeof ProfileReleaseStatusItemResourceSchema
>

export const MetadataProfileResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    primaryAlbumTypes: v.nullable(v.array(ProfilePrimaryAlbumTypeItemResourceSchema)),
    secondaryAlbumTypes: v.nullable(v.array(ProfileSecondaryAlbumTypeItemResourceSchema)),
    releaseStatuses: v.nullable(v.array(ProfileReleaseStatusItemResourceSchema)),
  }),
)

export type MetadataProfileResource = v.InferOutput<typeof MetadataProfileResourceSchema>

export const WriteAudioTagsTypeSchema = v.picklist(['no', 'newFiles', 'allFiles', 'sync'])

export type WriteAudioTagsType = v.InferOutput<typeof WriteAudioTagsTypeSchema>

export const MetadataProviderConfigResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    metadataSource: v.nullable(v.string()),
    writeAudioTags: WriteAudioTagsTypeSchema,
    scrubAudioTags: v.boolean(),
    embedCoverArt: v.boolean(),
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
    renameTracks: v.boolean(),
    replaceIllegalCharacters: v.boolean(),
    colonReplacementFormat: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    standardTrackFormat: v.nullable(v.string()),
    multiDiscTrackFormat: v.nullable(v.string()),
    artistFolderFormat: v.nullable(v.string()),
    includeArtistName: v.boolean(),
    includeAlbumTitle: v.boolean(),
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
  onArtistAdd?: boolean | undefined
  onArtistDelete?: boolean | undefined
  onAlbumDelete?: boolean | undefined
  onHealthIssue?: boolean | undefined
  onHealthRestored?: boolean | undefined
  onDownloadFailure?: boolean | undefined
  onImportFailure?: boolean | undefined
  onTrackRetag?: boolean | undefined
  onApplicationUpdate?: boolean | undefined
  supportsOnGrab?: boolean | undefined
  supportsOnReleaseImport?: boolean | undefined
  supportsOnUpgrade?: boolean | undefined
  supportsOnRename?: boolean | undefined
  supportsOnArtistAdd?: boolean | undefined
  supportsOnArtistDelete?: boolean | undefined
  supportsOnAlbumDelete?: boolean | undefined
  supportsOnHealthIssue?: boolean | undefined
  supportsOnHealthRestored?: boolean | undefined
  includeHealthWarnings?: boolean | undefined
  supportsOnDownloadFailure?: boolean | undefined
  supportsOnImportFailure?: boolean | undefined
  supportsOnTrackRetag?: boolean | undefined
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
    onArtistAdd: v.boolean(),
    onArtistDelete: v.boolean(),
    onAlbumDelete: v.boolean(),
    onHealthIssue: v.boolean(),
    onHealthRestored: v.boolean(),
    onDownloadFailure: v.boolean(),
    onImportFailure: v.boolean(),
    onTrackRetag: v.boolean(),
    onApplicationUpdate: v.boolean(),
    supportsOnGrab: v.boolean(),
    supportsOnReleaseImport: v.boolean(),
    supportsOnUpgrade: v.boolean(),
    supportsOnRename: v.boolean(),
    supportsOnArtistAdd: v.boolean(),
    supportsOnArtistDelete: v.boolean(),
    supportsOnAlbumDelete: v.boolean(),
    supportsOnHealthIssue: v.boolean(),
    supportsOnHealthRestored: v.boolean(),
    includeHealthWarnings: v.boolean(),
    supportsOnDownloadFailure: v.boolean(),
    supportsOnImportFailure: v.boolean(),
    supportsOnTrackRetag: v.boolean(),
    supportsOnApplicationUpdate: v.boolean(),
    testCommand: v.nullable(v.string()),
  }),
)

export type NotificationResource = v.InferOutput<typeof NotificationResourceSchema>

export const ParsedAlbumInfoSchema = v.partial(
  v.strictObject({
    releaseTitle: v.nullable(v.string()),
    albumTitle: v.nullable(v.string()),
    artistName: v.nullable(v.string()),
    albumType: v.nullable(v.string()),
    artistTitleInfo: ArtistTitleInfoSchema,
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
  }),
)

export type ParsedAlbumInfo = v.InferOutput<typeof ParsedAlbumInfoSchema>

export const ParseResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    title: v.nullable(v.string()),
    parsedAlbumInfo: ParsedAlbumInfoSchema,
    artist: ArtistResourceSchema,
    albums: v.nullable(v.array(AlbumResourceSchema)),
    customFormats: v.nullable(v.array(CustomFormatResourceSchema)),
    customFormatScore: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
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
    preferredSize: v.nullable(v.number()),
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
  'importBlocked',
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
    artistId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    albumId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    artist: ArtistResourceSchema,
    album: AlbumResourceSchema,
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
    added: v.nullable(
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
    trackFileCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    trackHasFileCount: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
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
    artistName: v.nullable(v.string()),
    albumTitle: v.nullable(v.string()),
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
    artistId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    albumId: v.nullable(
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

export const RenameTrackResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    artistId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    albumId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    trackNumbers: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    trackFileId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    existingPath: v.nullable(v.string()),
    newPath: v.nullable(v.string()),
  }),
)

export type RenameTrackResource = v.InferOutput<typeof RenameTrackResourceSchema>

export const TagDifferenceSchema = v.partial(
  v.strictObject({
    field: v.nullable(v.string()),
    oldValue: v.nullable(v.string()),
    newValue: v.nullable(v.string()),
  }),
)

export type TagDifference = v.InferOutput<typeof TagDifferenceSchema>

export const RetagTrackResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    artistId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    albumId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    trackNumbers: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    trackFileId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    path: v.nullable(v.string()),
    changes: v.nullable(v.array(TagDifferenceSchema)),
  }),
)

export type RetagTrackResource = v.InferOutput<typeof RetagTrackResourceSchema>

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

export const SearchResourceSchema = v.partial(
  v.strictObject({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    foreignId: v.nullable(v.string()),
    artist: ArtistResourceSchema,
    album: AlbumResourceSchema,
  }),
)

export type SearchResource = v.InferOutput<typeof SearchResourceSchema>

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
    autoTagIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    artistIds: v.nullable(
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

export const TrackFileListResourceSchema = v.partial(
  v.strictObject({
    trackFileIds: v.nullable(
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    quality: QualityModelSchema,
    sceneName: v.nullable(v.string()),
    releaseGroup: v.nullable(v.string()),
  }),
)

export type TrackFileListResource = v.InferOutput<typeof TrackFileListResourceSchema>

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
    expandAlbumByDefault: v.boolean(),
    expandSingleByDefault: v.boolean(),
    expandEPByDefault: v.boolean(),
    expandBroadcastByDefault: v.boolean(),
    expandOtherByDefault: v.boolean(),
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

export const getApiV1AlbumHandler = defineHandler({
  query: v.object({
    artistId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    albumIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    foreignAlbumId: v.optional(v.string()),
    includeAllArtistAlbums: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(AlbumResourceSchema),
})

export const postApiV1AlbumHandler = defineHandler({
  json: AlbumResourceSchema,
  response: AlbumResourceSchema,
})

export const getApiV1AlbumIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: AlbumResourceSchema,
})

export const putApiV1AlbumIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AlbumResourceSchema,
  response: AlbumResourceSchema,
})

export const deleteApiV1AlbumIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    deleteFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    addImportListExclusion: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const putApiV1AlbumMonitorHandler = defineHandler({ json: AlbumsMonitoredResourceSchema })

export const getApiV1AlbumLookupHandler = defineHandler({
  query: v.partial(v.object({ term: v.string() })),
  response: v.array(AlbumResourceSchema),
})

export const postApiV1AlbumstudioHandler = defineHandler({ json: AlbumStudioResourceSchema })

export const getApiHandler = defineHandler({})

export const getApiV1ArtistIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: ArtistResourceSchema,
})

export const putApiV1ArtistIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    moveFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ArtistResourceSchema,
  response: ArtistResourceSchema,
})

export const deleteApiV1ArtistIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    deleteFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    addImportListExclusion: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getApiV1ArtistHandler = defineHandler({
  query: v.partial(
    v.object({
      mbId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  response: v.array(ArtistResourceSchema),
})

export const postApiV1ArtistHandler = defineHandler({
  json: ArtistResourceSchema,
  response: ArtistResourceSchema,
})

export const putApiV1ArtistEditorHandler = defineHandler({ json: ArtistEditorResourceSchema })

export const deleteApiV1ArtistEditorHandler = defineHandler({ json: ArtistEditorResourceSchema })

export const getApiV1ArtistLookupHandler = defineHandler({
  query: v.partial(v.object({ term: v.string() })),
  response: v.array(ArtistResourceSchema),
})

export const getApiV1AutotaggingIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: AutoTaggingResourceSchema,
})

export const putApiV1AutotaggingIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: AutoTaggingResourceSchema,
  response: AutoTaggingResourceSchema,
})

export const deleteApiV1AutotaggingIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1AutotaggingHandler = defineHandler({
  response: v.array(AutoTaggingResourceSchema),
})

export const postApiV1AutotaggingHandler = defineHandler({
  json: AutoTaggingResourceSchema,
  response: AutoTaggingResourceSchema,
})

export const getApiV1AutotaggingSchemaHandler = defineHandler({})

export const getApiV1SystemBackupHandler = defineHandler({
  response: v.array(BackupResourceSchema),
})

export const deleteApiV1SystemBackupIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const deleteApiV1BlocklistBulkHandler = defineHandler({ json: BlocklistBulkResourceSchema })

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
    unmonitored: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    includeArtist: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    tags: v.optional(v.string(), ''),
  }),
  response: v.array(AlbumResourceSchema),
})

export const getApiV1CalendarIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: AlbumResourceSchema,
})

export const getApiV1CommandIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1CommandHandler = defineHandler({ response: v.array(CommandResourceSchema) })

export const postApiV1CommandHandler = defineHandler({
  json: CommandResourceSchema,
  response: CommandResourceSchema,
})

export const getApiV1CustomfilterIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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

export const getApiV1CustomformatIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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

export const putApiV1CustomformatBulkHandler = defineHandler({
  json: CustomFormatBulkResourceSchema,
  response: CustomFormatResourceSchema,
})

export const deleteApiV1CustomformatBulkHandler = defineHandler({
  json: CustomFormatBulkResourceSchema,
})

export const getApiV1CustomformatSchemaHandler = defineHandler({})

export const getApiV1WantedCutoffHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
    includeArtist: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    monitored: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: AlbumResourcePagingResourceSchema,
})

export const getApiV1WantedCutoffIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: AlbumResourceSchema,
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
})

export const getApiV1DiskspaceHandler = defineHandler({
  response: v.array(DiskSpaceResourceSchema),
})

export const getApiV1DownloadclientIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1DownloadclientHandler = defineHandler({
  response: v.array(DownloadClientResourceSchema),
})

export const postApiV1DownloadclientHandler = defineHandler({
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: DownloadClientResourceSchema,
  response: DownloadClientResourceSchema,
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
    forceTest: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: DownloadClientResourceSchema,
})

export const postApiV1DownloadclientTestallHandler = defineHandler({})

export const postApiV1DownloadclientActionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: DownloadClientResourceSchema,
})

export const getApiV1ConfigDownloadclientIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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

export const getApiV1ConfigDownloadclientHandler = defineHandler({
  response: DownloadClientConfigResourceSchema,
})

export const getApiV1FilesystemHandler = defineHandler({
  query: v.object({
    path: v.optional(v.string()),
    includeFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    allowFoldersWithoutTrailingSlashes: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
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
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
    includeArtist: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    includeAlbum: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    includeTrack: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    eventType: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    albumId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    downloadId: v.optional(v.string()),
    artistIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    quality: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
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
    includeArtist: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    includeAlbum: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    includeTrack: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(HistoryResourceSchema),
})

export const getApiV1HistoryArtistHandler = defineHandler({
  query: v.object({
    artistId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    albumId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    eventType: v.optional(EntityHistoryEventTypeSchema),
    includeArtist: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    includeAlbum: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    includeTrack: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(HistoryResourceSchema),
})

export const postApiV1HistoryFailedIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1ConfigHostIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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

export const getApiV1ConfigHostHandler = defineHandler({ response: HostConfigResourceSchema })

export const getApiV1ImportlistIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1ImportlistHandler = defineHandler({
  response: v.array(ImportListResourceSchema),
})

export const postApiV1ImportlistHandler = defineHandler({
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ImportListResourceSchema,
  response: ImportListResourceSchema,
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
    forceTest: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: ImportListResourceSchema,
})

export const postApiV1ImportlistTestallHandler = defineHandler({})

export const postApiV1ImportlistActionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: ImportListResourceSchema,
})

export const getApiV1ImportlistexclusionIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1ImportlistexclusionHandler = defineHandler({
  response: v.array(ImportListExclusionResourceSchema),
})

export const postApiV1ImportlistexclusionHandler = defineHandler({
  json: ImportListExclusionResourceSchema,
  response: ImportListExclusionResourceSchema,
})

export const getApiV1IndexerIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: IndexerResourceSchema,
  response: IndexerResourceSchema,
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
    forceTest: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: IndexerResourceSchema,
})

export const postApiV1IndexerTestallHandler = defineHandler({})

export const postApiV1IndexerActionNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: IndexerResourceSchema,
})

export const getApiV1ConfigIndexerIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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

export const getApiV1ConfigIndexerHandler = defineHandler({ response: IndexerConfigResourceSchema })

export const getApiV1IndexerflagHandler = defineHandler({
  response: v.array(IndexerFlagResourceSchema),
})

export const getApiV1LanguageIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: LanguageResourceSchema,
})

export const getApiV1LanguageHandler = defineHandler({ response: v.array(LanguageResourceSchema) })

export const getApiV1LocalizationHandler = defineHandler({ response: LocalizationResourceSchema })

export const getApiV1LogHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
    artistId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    filterExistingFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    replaceExistingFiles: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.array(ManualImportResourceSchema),
})

export const postApiV1ManualimportHandler = defineHandler({
  json: v.array(ManualImportUpdateResourceSchema),
})

export const getApiV1MediacoverArtistArtistIdFilenameHandler = defineHandler({
  param: v.object({
    artistId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    filename: v.pipe(v.string(), v.regex(/(.+)\.(jpg|png|gif)/)),
  }),
})

export const getApiV1MediacoverAlbumAlbumIdFilenameHandler = defineHandler({
  param: v.object({
    albumId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    filename: v.pipe(v.string(), v.regex(/(.+)\.(jpg|png|gif)/)),
  }),
})

export const getApiV1ConfigMediamanagementIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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

export const getApiV1ConfigMediamanagementHandler = defineHandler({
  response: MediaManagementConfigResourceSchema,
})

export const getApiV1MetadataIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1MetadataHandler = defineHandler({ response: v.array(MetadataResourceSchema) })

export const postApiV1MetadataHandler = defineHandler({
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: MetadataResourceSchema,
  response: MetadataResourceSchema,
})

export const getApiV1MetadataSchemaHandler = defineHandler({
  response: v.array(MetadataResourceSchema),
})

export const postApiV1MetadataTestHandler = defineHandler({
  query: v.object({
    forceTest: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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

export const getApiV1ConfigMetadataproviderIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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

export const getApiV1ConfigMetadataproviderHandler = defineHandler({
  response: MetadataProviderConfigResourceSchema,
})

export const getApiV1WantedMissingHandler = defineHandler({
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
    includeArtist: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    monitored: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: AlbumResourcePagingResourceSchema,
})

export const getApiV1WantedMissingIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: AlbumResourceSchema,
})

export const getApiV1ConfigNamingIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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

export const getApiV1ConfigNamingHandler = defineHandler({ response: NamingConfigResourceSchema })

export const getApiV1ConfigNamingExamplesHandler = defineHandler({
  query: v.partial(
    v.object({
      renameTracks: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      replaceIllegalCharacters: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      colonReplacementFormat: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      standardTrackFormat: v.string(),
      multiDiscTrackFormat: v.string(),
      artistFolderFormat: v.string(),
      includeArtistName: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      includeAlbumTitle: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      includeQuality: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      replaceSpaces: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      separator: v.string(),
      numberStyle: v.string(),
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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

export const getApiV1NotificationIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1NotificationHandler = defineHandler({
  response: v.array(NotificationResourceSchema),
})

export const postApiV1NotificationHandler = defineHandler({
  query: v.object({
    forceSave: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  json: NotificationResourceSchema,
  response: NotificationResourceSchema,
})

export const getApiV1NotificationSchemaHandler = defineHandler({
  response: v.array(NotificationResourceSchema),
})

export const postApiV1NotificationTestHandler = defineHandler({
  query: v.object({
    forceTest: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  query: v.object({
    removeFromClient: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    blocklist: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    skipRedownload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    changeCategory: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const deleteApiV1QueueBulkHandler = defineHandler({
  query: v.object({
    removeFromClient: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    blocklist: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    skipRedownload: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    changeCategory: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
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
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
    includeUnknownArtistItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    includeArtist: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    includeAlbum: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    artistIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    protocol: v.optional(DownloadProtocolSchema),
    quality: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
  }),
  response: QueueResourcePagingResourceSchema,
})

export const postApiV1QueueGrabIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
    artistId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    albumIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
    ),
    includeArtist: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    includeAlbum: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.array(QueueResourceSchema),
})

export const getApiV1QueueStatusHandler = defineHandler({ response: QueueStatusResourceSchema })

export const getApiV1ReleaseHandler = defineHandler({
  query: v.partial(
    v.object({
      albumId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      artistId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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

export const getApiV1ReleaseprofileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1ReleaseprofileHandler = defineHandler({
  response: v.array(ReleaseProfileResourceSchema),
})

export const postApiV1ReleaseprofileHandler = defineHandler({
  json: ReleaseProfileResourceSchema,
  response: ReleaseProfileResourceSchema,
})

export const postApiV1ReleasePushHandler = defineHandler({
  json: ReleaseResourceSchema,
  response: ReleaseResourceSchema,
})

export const getApiV1RemotepathmappingIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1RemotepathmappingHandler = defineHandler({
  response: v.array(RemotePathMappingResourceSchema),
})

export const postApiV1RemotepathmappingHandler = defineHandler({
  json: RemotePathMappingResourceSchema,
  response: RemotePathMappingResourceSchema,
})

export const getApiV1RenameHandler = defineHandler({
  query: v.partial(
    v.object({
      artistId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      albumId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(RenameTrackResourceSchema),
})

export const getApiV1RetagHandler = defineHandler({
  query: v.partial(
    v.object({
      artistId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      albumId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.array(RetagTrackResourceSchema),
})

export const getApiV1RootfolderIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1RootfolderHandler = defineHandler({
  response: v.array(RootFolderResourceSchema),
})

export const postApiV1RootfolderHandler = defineHandler({
  json: RootFolderResourceSchema,
  response: RootFolderResourceSchema,
})

export const getApiV1SearchHandler = defineHandler({
  query: v.partial(v.object({ term: v.string() })),
  response: v.array(SearchResourceSchema),
})

export const getApiV1SystemStatusHandler = defineHandler({ response: SystemResourceSchema })

export const getApiV1SystemRoutesHandler = defineHandler({})

export const getApiV1SystemRoutesDuplicateHandler = defineHandler({})

export const postApiV1SystemShutdownHandler = defineHandler({})

export const postApiV1SystemRestartHandler = defineHandler({})

export const getApiV1TagIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1TagHandler = defineHandler({ response: v.array(TagResourceSchema) })

export const postApiV1TagHandler = defineHandler({
  json: TagResourceSchema,
  response: TagResourceSchema,
})

export const getApiV1TagDetailIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: TagDetailsResourceSchema,
})

export const getApiV1TagDetailHandler = defineHandler({
  response: v.array(TagDetailsResourceSchema),
})

export const getApiV1SystemTaskHandler = defineHandler({ response: v.array(TaskResourceSchema) })

export const getApiV1SystemTaskIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: TaskResourceSchema,
})

export const getApiV1TrackHandler = defineHandler({
  query: v.partial(
    v.object({
      artistId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      albumId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      albumReleaseId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      trackIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
  response: v.array(TrackResourceSchema),
})

export const getApiV1TrackIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: TrackResourceSchema,
})

export const getApiV1TrackfileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
  response: TrackFileResourceSchema,
})

export const putApiV1TrackfileIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: TrackFileResourceSchema,
  response: TrackFileResourceSchema,
})

export const deleteApiV1TrackfileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
})

export const getApiV1TrackfileHandler = defineHandler({
  query: v.partial(
    v.object({
      artistId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      trackFileIds: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      ),
      albumId: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(TrackFileResourceSchema),
})

export const putApiV1TrackfileEditorHandler = defineHandler({ json: TrackFileListResourceSchema })

export const deleteApiV1TrackfileBulkHandler = defineHandler({ json: TrackFileListResourceSchema })

export const getApiV1ConfigUiIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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

export const getFeedV1CalendarLidarrIcsHandler = defineHandler({
  query: v.object({
    pastDays: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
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
    tags: v.optional(v.string(), ''),
    unmonitored: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const getPingHandler = defineHandler({ response: PingResourceSchema })

export const headPingHandler = defineHandler({ response: PingResourceSchema })

export const getContentPathHandler = defineHandler({
  param: v.object({ path: v.pipe(v.string(), v.regex(/^(?!api\/).*/)) }),
})

export const getHandler = defineHandler({ param: v.object({ path: v.string() }) })

export const getPathHandler = defineHandler({
  param: v.object({ path: v.pipe(v.string(), v.regex(/^(?!(api|feed)\/).*/)) }),
})
