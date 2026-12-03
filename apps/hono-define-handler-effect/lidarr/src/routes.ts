import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AlbumAddTypeSchema = Schema.Literals(['automatic', 'manual'])

export type AlbumAddType = Schema.Schema.Type<typeof AlbumAddTypeSchema>

export const AddAlbumOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    addType: Schema.optionalKey(AlbumAddTypeSchema),
    searchForNewAlbum: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['addType', 'searchForNewAlbum'].includes(key)),
  ),
)

export type AddAlbumOptions = Schema.Schema.Type<typeof AddAlbumOptionsSchema>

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

export const AddArtistOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    monitor: Schema.optionalKey(MonitorTypesSchema),
    albumsToMonitor: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    monitored: Schema.optionalKey(Schema.Boolean),
    searchForMissingAlbums: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['monitor', 'albumsToMonitor', 'monitored', 'searchForMissingAlbums'].includes(key),
    ),
  ),
)

export type AddArtistOptions = Schema.Schema.Type<typeof AddArtistOptionsSchema>

export const MediumResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    mediumNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    mediumName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mediumFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['mediumNumber', 'mediumName', 'mediumFormat'].includes(key)),
  ),
)

export type MediumResource = Schema.Schema.Type<typeof MediumResourceSchema>

export const AlbumReleaseResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    albumId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    foreignReleaseId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    status: Schema.optionalKey(Schema.NullOr(Schema.String)),
    duration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    trackCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    media: Schema.optionalKey(Schema.NullOr(Schema.Array(MediumResourceSchema))),
    mediumCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true }),
    ),
    disambiguation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    country: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    label: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    format: Schema.optionalKey(Schema.NullOr(Schema.String)),
    monitored: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'albumId',
        'foreignReleaseId',
        'title',
        'status',
        'duration',
        'trackCount',
        'media',
        'mediumCount',
        'disambiguation',
        'country',
        'label',
        'format',
        'monitored',
      ].includes(key),
    ),
  ),
)

export type AlbumReleaseResource = Schema.Schema.Type<typeof AlbumReleaseResourceSchema>

export const RatingsSchema = Schema.StructWithRest(
  Schema.Struct({
    votes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    value: Schema.optionalKey(Schema.Number),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['votes', 'value'].includes(key))),
)

export type Ratings = Schema.Schema.Type<typeof RatingsSchema>

export const ArtistStatusTypeSchema = Schema.Literals(['continuing', 'ended', 'deleted'])

export type ArtistStatusType = Schema.Schema.Type<typeof ArtistStatusTypeSchema>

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

export const MemberSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    instrument: Schema.optionalKey(Schema.NullOr(Schema.String)),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['name', 'instrument', 'images'].includes(key)),
  ),
)

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const NewItemMonitorTypesSchema = Schema.Literals(['all', 'none', 'new'])

export type NewItemMonitorTypes = Schema.Schema.Type<typeof NewItemMonitorTypesSchema>

export const ArtistStatisticsResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    albumCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    trackFileCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    trackCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalTrackCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
    percentOfTracks: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'albumCount',
        'trackFileCount',
        'trackCount',
        'totalTrackCount',
        'sizeOnDisk',
        'percentOfTracks',
      ].includes(key),
    ),
  ),
)

export type ArtistStatisticsResource = Schema.Schema.Type<typeof ArtistStatisticsResourceSchema>

export const AlbumStatisticsResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    trackFileCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    trackCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    totalTrackCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
    percentOfTracks: Schema.optionalKey(Schema.Number.annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['trackFileCount', 'trackCount', 'totalTrackCount', 'sizeOnDisk', 'percentOfTracks'].includes(
        key,
      ),
    ),
  ),
)

export type AlbumStatisticsResource = Schema.Schema.Type<typeof AlbumStatisticsResourceSchema>

type AlbumResourceType = {
  id?: number
  title?: string | null
  disambiguation?: string | null
  overview?: string | null
  artistId?: number
  foreignAlbumId?: string | null
  monitored?: boolean
  anyReleaseOk?: boolean
  profileId?: number
  duration?: number
  albumType?: string | null
  secondaryTypes?: readonly string[] | null
  mediumCount?: number
  ratings?: Schema.Schema.Type<typeof RatingsSchema>
  releaseDate?: string | null
  releases?: readonly Schema.Schema.Type<typeof AlbumReleaseResourceSchema>[] | null
  genres?: readonly string[] | null
  media?: readonly Schema.Schema.Type<typeof MediumResourceSchema>[] | null
  artist?: Schema.Schema.Type<typeof ArtistResourceSchema>
  images?: readonly Schema.Schema.Type<typeof MediaCoverSchema>[] | null
  links?: readonly Schema.Schema.Type<typeof LinksSchema>[] | null
  lastSearchTime?: string | null
  statistics?: Schema.Schema.Type<typeof AlbumStatisticsResourceSchema>
  addOptions?: Schema.Schema.Type<typeof AddAlbumOptionsSchema>
  remoteCover?: string | null
}

export const AlbumResourceSchema: Schema.Codec<AlbumResourceType, unknown> = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    disambiguation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
    artistId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    foreignAlbumId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    monitored: Schema.optionalKey(Schema.Boolean),
    anyReleaseOk: Schema.optionalKey(Schema.Boolean),
    profileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    duration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    albumType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    secondaryTypes: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    mediumCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true }),
    ),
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
    releases: Schema.optionalKey(Schema.NullOr(Schema.Array(AlbumReleaseResourceSchema))),
    genres: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    media: Schema.optionalKey(Schema.NullOr(Schema.Array(MediumResourceSchema))),
    artist: Schema.optionalKey(Schema.suspend(() => ArtistResourceSchema)),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
    links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinksSchema))),
    lastSearchTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    statistics: Schema.optionalKey(AlbumStatisticsResourceSchema),
    addOptions: Schema.optionalKey(AddAlbumOptionsSchema),
    remoteCover: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'title',
        'disambiguation',
        'overview',
        'artistId',
        'foreignAlbumId',
        'monitored',
        'anyReleaseOk',
        'profileId',
        'duration',
        'albumType',
        'secondaryTypes',
        'mediumCount',
        'ratings',
        'releaseDate',
        'releases',
        'genres',
        'media',
        'artist',
        'images',
        'links',
        'lastSearchTime',
        'statistics',
        'addOptions',
        'remoteCover',
      ].includes(key),
    ),
  ),
)

export type AlbumResource = Schema.Schema.Type<typeof AlbumResourceSchema>

type ArtistResourceType = {
  id?: number
  status?: Schema.Schema.Type<typeof ArtistStatusTypeSchema>
  ended?: boolean
  artistName?: string | null
  foreignArtistId?: string | null
  mbId?: string | null
  tadbId?: number
  discogsId?: number
  allMusicId?: string | null
  overview?: string | null
  artistType?: string | null
  disambiguation?: string | null
  links?: readonly Schema.Schema.Type<typeof LinksSchema>[] | null
  nextAlbum?: Schema.Schema.Type<typeof AlbumResourceSchema>
  lastAlbum?: Schema.Schema.Type<typeof AlbumResourceSchema>
  images?: readonly Schema.Schema.Type<typeof MediaCoverSchema>[] | null
  members?: readonly Schema.Schema.Type<typeof MemberSchema>[] | null
  remotePoster?: string | null
  path?: string | null
  qualityProfileId?: number
  metadataProfileId?: number
  monitored?: boolean
  monitorNewItems?: Schema.Schema.Type<typeof NewItemMonitorTypesSchema>
  rootFolderPath?: string | null
  folder?: string | null
  genres?: readonly string[] | null
  cleanName?: string | null
  sortName?: string | null
  tags?: readonly number[] | null
  added?: string
  addOptions?: Schema.Schema.Type<typeof AddArtistOptionsSchema>
  ratings?: Schema.Schema.Type<typeof RatingsSchema>
  statistics?: Schema.Schema.Type<typeof ArtistStatisticsResourceSchema>
}

export const ArtistResourceSchema: Schema.Codec<ArtistResourceType, unknown> =
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      status: Schema.optionalKey(ArtistStatusTypeSchema),
      ended: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
      artistName: Schema.optionalKey(Schema.NullOr(Schema.String)),
      foreignArtistId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      mbId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      tadbId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      discogsId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
      allMusicId: Schema.optionalKey(Schema.NullOr(Schema.String)),
      overview: Schema.optionalKey(Schema.NullOr(Schema.String)),
      artistType: Schema.optionalKey(Schema.NullOr(Schema.String)),
      disambiguation: Schema.optionalKey(Schema.NullOr(Schema.String)),
      links: Schema.optionalKey(Schema.NullOr(Schema.Array(LinksSchema))),
      nextAlbum: Schema.optionalKey(Schema.suspend(() => AlbumResourceSchema)),
      lastAlbum: Schema.optionalKey(Schema.suspend(() => AlbumResourceSchema)),
      images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
      members: Schema.optionalKey(Schema.NullOr(Schema.Array(MemberSchema))),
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
      addOptions: Schema.optionalKey(AddArtistOptionsSchema),
      ratings: Schema.optionalKey(RatingsSchema),
      statistics: Schema.optionalKey(ArtistStatisticsResourceSchema),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'status',
          'ended',
          'artistName',
          'foreignArtistId',
          'mbId',
          'tadbId',
          'discogsId',
          'allMusicId',
          'overview',
          'artistType',
          'disambiguation',
          'links',
          'nextAlbum',
          'lastAlbum',
          'images',
          'members',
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
          'tags',
          'added',
          'addOptions',
          'ratings',
          'statistics',
        ].includes(key),
      ),
    ),
  )

export type ArtistResource = Schema.Schema.Type<typeof ArtistResourceSchema>

export const SortDirectionSchema = Schema.Literals(['default', 'ascending', 'descending'])

export type SortDirection = Schema.Schema.Type<typeof SortDirectionSchema>

export const AlbumResourcePagingResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    sortKey: Schema.optionalKey(Schema.NullOr(Schema.String)),
    sortDirection: Schema.optionalKey(SortDirectionSchema),
    totalRecords: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    records: Schema.optionalKey(Schema.NullOr(Schema.Array(AlbumResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['page', 'pageSize', 'sortKey', 'sortDirection', 'totalRecords', 'records'].includes(key),
    ),
  ),
)

export type AlbumResourcePagingResource = Schema.Schema.Type<
  typeof AlbumResourcePagingResourceSchema
>

export const AlbumStudioArtistResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    monitored: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    albums: Schema.optionalKey(Schema.NullOr(Schema.Array(AlbumResourceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'monitored', 'albums'].includes(key)),
  ),
)

export type AlbumStudioArtistResource = Schema.Schema.Type<typeof AlbumStudioArtistResourceSchema>

export const MonitoringOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    monitor: Schema.optionalKey(MonitorTypesSchema),
    albumsToMonitor: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    monitored: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['monitor', 'albumsToMonitor', 'monitored'].includes(key)),
  ),
)

export type MonitoringOptions = Schema.Schema.Type<typeof MonitoringOptionsSchema>

export const AlbumStudioResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    artist: Schema.optionalKey(Schema.NullOr(Schema.Array(AlbumStudioArtistResourceSchema))),
    monitoringOptions: Schema.optionalKey(MonitoringOptionsSchema),
    monitorNewItems: Schema.optionalKey(NewItemMonitorTypesSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['artist', 'monitoringOptions', 'monitorNewItems'].includes(key),
    ),
  ),
)

export type AlbumStudioResource = Schema.Schema.Type<typeof AlbumStudioResourceSchema>

export const AlbumsMonitoredResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    albumIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    monitored: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['albumIds', 'monitored'].includes(key)),
  ),
)

export type AlbumsMonitoredResource = Schema.Schema.Type<typeof AlbumsMonitoredResourceSchema>

export const AllowFingerprintingSchema = Schema.Literals(['never', 'newFiles', 'allFiles'])

export type AllowFingerprinting = Schema.Schema.Type<typeof AllowFingerprintingSchema>

export const ApplyTagsSchema = Schema.Literals(['add', 'remove', 'replace'])

export type ApplyTags = Schema.Schema.Type<typeof ApplyTagsSchema>

export const ArtistEditorResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    artistIds: Schema.optionalKey(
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
    addImportListExclusion: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'artistIds',
        'monitored',
        'monitorNewItems',
        'qualityProfileId',
        'metadataProfileId',
        'rootFolderPath',
        'tags',
        'applyTags',
        'moveFiles',
        'deleteFiles',
        'addImportListExclusion',
      ].includes(key),
    ),
  ),
)

export type ArtistEditorResource = Schema.Schema.Type<typeof ArtistEditorResourceSchema>

export const ArtistTitleInfoSchema = Schema.StructWithRest(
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

export type ArtistTitleInfo = Schema.Schema.Type<typeof ArtistTitleInfoSchema>

export const AuthenticationRequiredTypeSchema = Schema.Literals([
  'enabled',
  'disabledForLocalAddresses',
])

export type AuthenticationRequiredType = Schema.Schema.Type<typeof AuthenticationRequiredTypeSchema>

export const AuthenticationTypeSchema = Schema.Literals(['none', 'basic', 'forms', 'external'])

export type AuthenticationType = Schema.Schema.Type<typeof AuthenticationTypeSchema>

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

export const PrivacyLevelSchema = Schema.Literals(['normal', 'password', 'apiKey', 'userName'])

export type PrivacyLevel = Schema.Schema.Type<typeof PrivacyLevelSchema>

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
    privacy: Schema.optionalKey(PrivacyLevelSchema),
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
        'privacy',
        'placeholder',
        'isFloat',
      ].includes(key),
    ),
  ),
)

export type Field = Schema.Schema.Type<typeof FieldSchema>

export const AutoTaggingSpecificationSchemaSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    implementation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    implementationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    negate: Schema.optionalKey(Schema.Boolean),
    required: Schema.optionalKey(Schema.Boolean),
    fields: Schema.optionalKey(Schema.NullOr(Schema.Array(FieldSchema))),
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
        'negate',
        'required',
        'fields',
      ].includes(key),
    ),
  ),
)

export type AutoTaggingSpecificationSchema = Schema.Schema.Type<
  typeof AutoTaggingSpecificationSchemaSchema
>

export const AutoTaggingResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    removeTagsAutomatically: Schema.optionalKey(Schema.Boolean),
    tags: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
    ),
    specifications: Schema.optionalKey(
      Schema.NullOr(Schema.Array(AutoTaggingSpecificationSchemaSchema)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'name', 'removeTagsAutomatically', 'tags', 'specifications'].includes(key),
    ),
  ),
)

export type AutoTaggingResource = Schema.Schema.Type<typeof AutoTaggingResourceSchema>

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
    artistId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    albumIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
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
    artist: Schema.optionalKey(ArtistResourceSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'artistId',
        'albumIds',
        'sourceTitle',
        'quality',
        'customFormats',
        'date',
        'protocol',
        'indexer',
        'message',
        'artist',
      ].includes(key),
    ),
  ),
)

export type BlocklistResource = Schema.Schema.Type<typeof BlocklistResourceSchema>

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

export const CustomFormatBulkResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
    ),
    includeCustomFormatWhenRenaming: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['ids', 'includeCustomFormatWhenRenaming'].includes(key)),
  ),
)

export type CustomFormatBulkResource = Schema.Schema.Type<typeof CustomFormatBulkResourceSchema>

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

export type EntityHistoryEventType = Schema.Schema.Type<typeof EntityHistoryEventTypeSchema>

export const FileDateTypeSchema = Schema.Literals(['none', 'albumReleaseDate'])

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

export const ParsedTrackInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    cleanTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    artistTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    albumTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    artistTitleInfo: Schema.optionalKey(ArtistTitleInfoSchema),
    artistMBId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    albumMBId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseMBId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    recordingMBId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    trackMBId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    discNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    discCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    country: Schema.optionalKey(IsoCountrySchema),
    year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    label: Schema.optionalKey(Schema.NullOr(Schema.String)),
    catalogNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
    disambiguation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    duration: Schema.optionalKey(Schema.String),
    quality: Schema.optionalKey(QualityModelSchema),
    mediaInfo: Schema.optionalKey(MediaInfoModelSchema),
    trackNumbers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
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
        'artistTitle',
        'albumTitle',
        'artistTitleInfo',
        'artistMBId',
        'albumMBId',
        'releaseMBId',
        'recordingMBId',
        'trackMBId',
        'discNumber',
        'discCount',
        'country',
        'year',
        'label',
        'catalogNumber',
        'disambiguation',
        'duration',
        'quality',
        'mediaInfo',
        'trackNumbers',
        'releaseGroup',
        'releaseHash',
      ].includes(key),
    ),
  ),
)

export type ParsedTrackInfo = Schema.Schema.Type<typeof ParsedTrackInfoSchema>

export const TrackFileResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    artistId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    albumId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
    sceneName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    quality: Schema.optionalKey(QualityModelSchema),
    qualityWeight: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    customFormats: Schema.optionalKey(Schema.NullOr(Schema.Array(CustomFormatResourceSchema))),
    customFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
        'artistId',
        'albumId',
        'path',
        'size',
        'dateAdded',
        'sceneName',
        'releaseGroup',
        'quality',
        'qualityWeight',
        'customFormats',
        'customFormatScore',
        'indexerFlags',
        'mediaInfo',
        'qualityCutoffNotMet',
        'audioTags',
      ].includes(key),
    ),
  ),
)

export type TrackFileResource = Schema.Schema.Type<typeof TrackFileResourceSchema>

export const TrackResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    artistId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    foreignTrackId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    foreignRecordingId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    trackFileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    albumId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    explicit: Schema.optionalKey(Schema.Boolean),
    absoluteTrackNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    trackNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    duration: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    trackFile: Schema.optionalKey(TrackFileResourceSchema),
    mediumNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    hasFile: Schema.optionalKey(Schema.Boolean),
    artist: Schema.optionalKey(ArtistResourceSchema),
    ratings: Schema.optionalKey(RatingsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'artistId',
        'foreignTrackId',
        'foreignRecordingId',
        'trackFileId',
        'albumId',
        'explicit',
        'absoluteTrackNumber',
        'trackNumber',
        'title',
        'duration',
        'trackFile',
        'mediumNumber',
        'hasFile',
        'artist',
        'ratings',
      ].includes(key),
    ),
  ),
)

export type TrackResource = Schema.Schema.Type<typeof TrackResourceSchema>

export const HistoryResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    albumId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    artistId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    trackId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
    album: Schema.optionalKey(AlbumResourceSchema),
    artist: Schema.optionalKey(ArtistResourceSchema),
    track: Schema.optionalKey(TrackResourceSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'albumId',
        'artistId',
        'trackId',
        'sourceTitle',
        'quality',
        'customFormats',
        'customFormatScore',
        'qualityCutoffNotMet',
        'date',
        'downloadId',
        'eventType',
        'data',
        'album',
        'artist',
        'track',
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
    logSizeLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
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
        'logSizeLimit',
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
      ].includes(key),
    ),
  ),
)

export type ImportListBulkResource = Schema.Schema.Type<typeof ImportListBulkResourceSchema>

export const ImportListExclusionResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    foreignId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    artistName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'foreignId', 'artistName'].includes(key)),
  ),
)

export type ImportListExclusionResource = Schema.Schema.Type<
  typeof ImportListExclusionResourceSchema
>

export const ImportListMonitorTypeSchema = Schema.Literals([
  'none',
  'specificAlbum',
  'entireArtist',
])

export type ImportListMonitorType = Schema.Schema.Type<typeof ImportListMonitorTypeSchema>

export const ImportListTypeSchema = Schema.Literals([
  'program',
  'spotify',
  'lastFm',
  'other',
  'advanced',
])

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

export const LocalizationResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    strings: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'strings'].includes(key))),
)

export type LocalizationResource = Schema.Schema.Type<typeof LocalizationResourceSchema>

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
    artist: Schema.optionalKey(ArtistResourceSchema),
    album: Schema.optionalKey(AlbumResourceSchema),
    albumReleaseId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tracks: Schema.optionalKey(Schema.NullOr(Schema.Array(TrackResourceSchema))),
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
        'artist',
        'album',
        'albumReleaseId',
        'tracks',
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
    artistId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    albumId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    albumReleaseId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    tracks: Schema.optionalKey(Schema.NullOr(Schema.Array(TrackResourceSchema))),
    trackIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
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
        'artistId',
        'albumId',
        'albumReleaseId',
        'tracks',
        'trackIds',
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
    autoUnmonitorPreviouslyDownloadedTracks: Schema.optionalKey(Schema.Boolean),
    recycleBin: Schema.optionalKey(Schema.NullOr(Schema.String)),
    recycleBinCleanupDays: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    downloadPropersAndRepacks: Schema.optionalKey(ProperDownloadTypesSchema),
    createEmptyArtistFolders: Schema.optionalKey(Schema.Boolean),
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
    enableMediaInfo: Schema.optionalKey(Schema.Boolean),
    useScriptImport: Schema.optionalKey(Schema.Boolean),
    scriptImportPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    importExtraFiles: Schema.optionalKey(Schema.Boolean),
    extraFileExtensions: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'autoUnmonitorPreviouslyDownloadedTracks',
        'recycleBin',
        'recycleBinCleanupDays',
        'downloadPropersAndRepacks',
        'createEmptyArtistFolders',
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
        'enableMediaInfo',
        'useScriptImport',
        'scriptImportPath',
        'importExtraFiles',
        'extraFileExtensions',
      ].includes(key),
    ),
  ),
)

export type MediaManagementConfigResource = Schema.Schema.Type<
  typeof MediaManagementConfigResourceSchema
>

export const PrimaryAlbumTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

export type PrimaryAlbumType = Schema.Schema.Type<typeof PrimaryAlbumTypeSchema>

export const ProfilePrimaryAlbumTypeItemResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    albumType: Schema.optionalKey(PrimaryAlbumTypeSchema),
    allowed: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'albumType', 'allowed'].includes(key)),
  ),
)

export type ProfilePrimaryAlbumTypeItemResource = Schema.Schema.Type<
  typeof ProfilePrimaryAlbumTypeItemResourceSchema
>

export const SecondaryAlbumTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

export type SecondaryAlbumType = Schema.Schema.Type<typeof SecondaryAlbumTypeSchema>

export const ProfileSecondaryAlbumTypeItemResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    albumType: Schema.optionalKey(SecondaryAlbumTypeSchema),
    allowed: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'albumType', 'allowed'].includes(key)),
  ),
)

export type ProfileSecondaryAlbumTypeItemResource = Schema.Schema.Type<
  typeof ProfileSecondaryAlbumTypeItemResourceSchema
>

export const ReleaseStatusSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
)

export type ReleaseStatus = Schema.Schema.Type<typeof ReleaseStatusSchema>

export const ProfileReleaseStatusItemResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    releaseStatus: Schema.optionalKey(ReleaseStatusSchema),
    allowed: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'releaseStatus', 'allowed'].includes(key)),
  ),
)

export type ProfileReleaseStatusItemResource = Schema.Schema.Type<
  typeof ProfileReleaseStatusItemResourceSchema
>

export const MetadataProfileResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    primaryAlbumTypes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ProfilePrimaryAlbumTypeItemResourceSchema)),
    ),
    secondaryAlbumTypes: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ProfileSecondaryAlbumTypeItemResourceSchema)),
    ),
    releaseStatuses: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ProfileReleaseStatusItemResourceSchema)),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'name', 'primaryAlbumTypes', 'secondaryAlbumTypes', 'releaseStatuses'].includes(key),
    ),
  ),
)

export type MetadataProfileResource = Schema.Schema.Type<typeof MetadataProfileResourceSchema>

export const WriteAudioTagsTypeSchema = Schema.Literals(['no', 'newFiles', 'allFiles', 'sync'])

export type WriteAudioTagsType = Schema.Schema.Type<typeof WriteAudioTagsTypeSchema>

export const MetadataProviderConfigResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    metadataSource: Schema.optionalKey(Schema.NullOr(Schema.String)),
    writeAudioTags: Schema.optionalKey(WriteAudioTagsTypeSchema),
    scrubAudioTags: Schema.optionalKey(Schema.Boolean),
    embedCoverArt: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'metadataSource', 'writeAudioTags', 'scrubAudioTags', 'embedCoverArt'].includes(key),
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
    renameTracks: Schema.optionalKey(Schema.Boolean),
    replaceIllegalCharacters: Schema.optionalKey(Schema.Boolean),
    colonReplacementFormat: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    standardTrackFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    multiDiscTrackFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    artistFolderFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
    includeArtistName: Schema.optionalKey(Schema.Boolean),
    includeAlbumTitle: Schema.optionalKey(Schema.Boolean),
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
        'renameTracks',
        'replaceIllegalCharacters',
        'colonReplacementFormat',
        'standardTrackFormat',
        'multiDiscTrackFormat',
        'artistFolderFormat',
        'includeArtistName',
        'includeAlbumTitle',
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
  onArtistAdd?: boolean
  onArtistDelete?: boolean
  onAlbumDelete?: boolean
  onHealthIssue?: boolean
  onHealthRestored?: boolean
  onDownloadFailure?: boolean
  onImportFailure?: boolean
  onTrackRetag?: boolean
  onApplicationUpdate?: boolean
  supportsOnGrab?: boolean
  supportsOnReleaseImport?: boolean
  supportsOnUpgrade?: boolean
  supportsOnRename?: boolean
  supportsOnArtistAdd?: boolean
  supportsOnArtistDelete?: boolean
  supportsOnAlbumDelete?: boolean
  supportsOnHealthIssue?: boolean
  supportsOnHealthRestored?: boolean
  includeHealthWarnings?: boolean
  supportsOnDownloadFailure?: boolean
  supportsOnImportFailure?: boolean
  supportsOnTrackRetag?: boolean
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
      onArtistAdd: Schema.optionalKey(Schema.Boolean),
      onArtistDelete: Schema.optionalKey(Schema.Boolean),
      onAlbumDelete: Schema.optionalKey(Schema.Boolean),
      onHealthIssue: Schema.optionalKey(Schema.Boolean),
      onHealthRestored: Schema.optionalKey(Schema.Boolean),
      onDownloadFailure: Schema.optionalKey(Schema.Boolean),
      onImportFailure: Schema.optionalKey(Schema.Boolean),
      onTrackRetag: Schema.optionalKey(Schema.Boolean),
      onApplicationUpdate: Schema.optionalKey(Schema.Boolean),
      supportsOnGrab: Schema.optionalKey(Schema.Boolean),
      supportsOnReleaseImport: Schema.optionalKey(Schema.Boolean),
      supportsOnUpgrade: Schema.optionalKey(Schema.Boolean),
      supportsOnRename: Schema.optionalKey(Schema.Boolean),
      supportsOnArtistAdd: Schema.optionalKey(Schema.Boolean),
      supportsOnArtistDelete: Schema.optionalKey(Schema.Boolean),
      supportsOnAlbumDelete: Schema.optionalKey(Schema.Boolean),
      supportsOnHealthIssue: Schema.optionalKey(Schema.Boolean),
      supportsOnHealthRestored: Schema.optionalKey(Schema.Boolean),
      includeHealthWarnings: Schema.optionalKey(Schema.Boolean),
      supportsOnDownloadFailure: Schema.optionalKey(Schema.Boolean),
      supportsOnImportFailure: Schema.optionalKey(Schema.Boolean),
      supportsOnTrackRetag: Schema.optionalKey(Schema.Boolean),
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
          'onArtistAdd',
          'onArtistDelete',
          'onAlbumDelete',
          'onHealthIssue',
          'onHealthRestored',
          'onDownloadFailure',
          'onImportFailure',
          'onTrackRetag',
          'onApplicationUpdate',
          'supportsOnGrab',
          'supportsOnReleaseImport',
          'supportsOnUpgrade',
          'supportsOnRename',
          'supportsOnArtistAdd',
          'supportsOnArtistDelete',
          'supportsOnAlbumDelete',
          'supportsOnHealthIssue',
          'supportsOnHealthRestored',
          'includeHealthWarnings',
          'supportsOnDownloadFailure',
          'supportsOnImportFailure',
          'supportsOnTrackRetag',
          'supportsOnApplicationUpdate',
          'testCommand',
        ].includes(key),
      ),
    ),
  )

export type NotificationResource = Schema.Schema.Type<typeof NotificationResourceSchema>

export const ParsedAlbumInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    releaseTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    albumTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
    artistName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    albumType: Schema.optionalKey(Schema.NullOr(Schema.String)),
    artistTitleInfo: Schema.optionalKey(ArtistTitleInfoSchema),
    quality: Schema.optionalKey(QualityModelSchema),
    releaseDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
    discography: Schema.optionalKey(Schema.Boolean),
    discographyStart: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    discographyEnd: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    releaseGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseHash: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseVersion: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'releaseTitle',
        'albumTitle',
        'artistName',
        'albumType',
        'artistTitleInfo',
        'quality',
        'releaseDate',
        'discography',
        'discographyStart',
        'discographyEnd',
        'releaseGroup',
        'releaseHash',
        'releaseVersion',
      ].includes(key),
    ),
  ),
)

export type ParsedAlbumInfo = Schema.Schema.Type<typeof ParsedAlbumInfoSchema>

export const ParseResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    parsedAlbumInfo: Schema.optionalKey(ParsedAlbumInfoSchema),
    artist: Schema.optionalKey(ArtistResourceSchema),
    albums: Schema.optionalKey(Schema.NullOr(Schema.Array(AlbumResourceSchema))),
    customFormats: Schema.optionalKey(Schema.NullOr(Schema.Array(CustomFormatResourceSchema))),
    customFormatScore: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'title',
        'parsedAlbumInfo',
        'artist',
        'albums',
        'customFormats',
        'customFormatScore',
      ].includes(key),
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
    preferredSize: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'quality', 'title', 'weight', 'minSize', 'maxSize', 'preferredSize'].includes(key),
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
  'importBlocked',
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
    artistId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    albumId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    artist: Schema.optionalKey(ArtistResourceSchema),
    album: Schema.optionalKey(AlbumResourceSchema),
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
    added: Schema.optionalKey(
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
    trackFileCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    trackHasFileCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    downloadForced: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'artistId',
        'albumId',
        'artist',
        'album',
        'quality',
        'customFormats',
        'customFormatScore',
        'size',
        'title',
        'sizeleft',
        'timeleft',
        'estimatedCompletionTime',
        'added',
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
        'trackFileCount',
        'trackHasFileCount',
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
    artistName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    albumTitle: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
    artistId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    albumId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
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
        'artistName',
        'albumTitle',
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
        'artistId',
        'albumId',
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

export const RenameTrackResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    artistId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    albumId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    trackNumbers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    trackFileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    existingPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    newPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'artistId',
        'albumId',
        'trackNumbers',
        'trackFileId',
        'existingPath',
        'newPath',
      ].includes(key),
    ),
  ),
)

export type RenameTrackResource = Schema.Schema.Type<typeof RenameTrackResourceSchema>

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

export const RetagTrackResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    artistId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    albumId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    trackNumbers: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    trackFileId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    path: Schema.optionalKey(Schema.NullOr(Schema.String)),
    changes: Schema.optionalKey(Schema.NullOr(Schema.Array(TagDifferenceSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'artistId', 'albumId', 'trackNumbers', 'trackFileId', 'path', 'changes'].includes(key),
    ),
  ),
)

export type RetagTrackResource = Schema.Schema.Type<typeof RetagTrackResourceSchema>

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

export const SearchResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    foreignId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    artist: Schema.optionalKey(ArtistResourceSchema),
    album: Schema.optionalKey(AlbumResourceSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['id', 'foreignId', 'artist', 'album'].includes(key)),
  ),
)

export type SearchResource = Schema.Schema.Type<typeof SearchResourceSchema>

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
    autoTagIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    artistIds: Schema.optionalKey(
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
        'autoTagIds',
        'artistIds',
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

export const TrackFileListResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    trackFileIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    quality: Schema.optionalKey(QualityModelSchema),
    sceneName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    releaseGroup: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['trackFileIds', 'quality', 'sceneName', 'releaseGroup'].includes(key),
    ),
  ),
)

export type TrackFileListResource = Schema.Schema.Type<typeof TrackFileListResourceSchema>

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
    expandAlbumByDefault: Schema.optionalKey(Schema.Boolean),
    expandSingleByDefault: Schema.optionalKey(Schema.Boolean),
    expandEPByDefault: Schema.optionalKey(Schema.Boolean),
    expandBroadcastByDefault: Schema.optionalKey(Schema.Boolean),
    expandOtherByDefault: Schema.optionalKey(Schema.Boolean),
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
        'expandAlbumByDefault',
        'expandSingleByDefault',
        'expandEPByDefault',
        'expandBroadcastByDefault',
        'expandOtherByDefault',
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

export const getApiV1AlbumHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      artistId: Schema.optionalKey(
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
      albumIds: Schema.optionalKey(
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
      foreignAlbumId: Schema.optionalKey(Schema.String),
      includeAllArtistAlbums: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(Schema.Array(AlbumResourceSchema)),
})

export const postApiV1AlbumHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AlbumResourceSchema),
  response: Schema.toStandardSchemaV1(AlbumResourceSchema),
})

export const getApiV1AlbumIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(AlbumResourceSchema),
})

export const putApiV1AlbumIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AlbumResourceSchema),
  response: Schema.toStandardSchemaV1(AlbumResourceSchema),
})

export const deleteApiV1AlbumIdHandler = defineHandler({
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

export const putApiV1AlbumMonitorHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AlbumsMonitoredResourceSchema),
})

export const getApiV1AlbumLookupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ term: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(AlbumResourceSchema)),
})

export const postApiV1AlbumstudioHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AlbumStudioResourceSchema),
})

export const getApiHandler = defineHandler({})

export const getApiV1ArtistIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ArtistResourceSchema),
})

export const putApiV1ArtistIdHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(ArtistResourceSchema),
  response: Schema.toStandardSchemaV1(ArtistResourceSchema),
})

export const deleteApiV1ArtistIdHandler = defineHandler({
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

export const getApiV1ArtistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ mbId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ArtistResourceSchema)),
})

export const postApiV1ArtistHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ArtistResourceSchema),
  response: Schema.toStandardSchemaV1(ArtistResourceSchema),
})

export const putApiV1ArtistEditorHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ArtistEditorResourceSchema),
})

export const deleteApiV1ArtistEditorHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ArtistEditorResourceSchema),
})

export const getApiV1ArtistLookupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ term: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ArtistResourceSchema)),
})

export const getApiV1AutotaggingIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(AutoTaggingResourceSchema),
})

export const putApiV1AutotaggingIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(AutoTaggingResourceSchema),
  response: Schema.toStandardSchemaV1(AutoTaggingResourceSchema),
})

export const deleteApiV1AutotaggingIdHandler = defineHandler({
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

export const getApiV1AutotaggingHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(AutoTaggingResourceSchema)),
})

export const postApiV1AutotaggingHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AutoTaggingResourceSchema),
  response: Schema.toStandardSchemaV1(AutoTaggingResourceSchema),
})

export const getApiV1AutotaggingSchemaHandler = defineHandler({})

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
      includeArtist: Schema.String.check(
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
      tags: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AlbumResourceSchema)),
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
  response: Schema.toStandardSchemaV1(AlbumResourceSchema),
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

export const getApiV1CommandHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(CommandResourceSchema)),
})

export const postApiV1CommandHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CommandResourceSchema),
  response: Schema.toStandardSchemaV1(CommandResourceSchema),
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

export const getApiV1CustomfilterHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(CustomFilterResourceSchema)),
})

export const postApiV1CustomfilterHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CustomFilterResourceSchema),
  response: Schema.toStandardSchemaV1(CustomFilterResourceSchema),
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

export const getApiV1CustomformatHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(CustomFormatResourceSchema)),
})

export const postApiV1CustomformatHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CustomFormatResourceSchema),
  response: Schema.toStandardSchemaV1(CustomFormatResourceSchema),
})

export const putApiV1CustomformatBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CustomFormatBulkResourceSchema),
  response: Schema.toStandardSchemaV1(CustomFormatResourceSchema),
})

export const deleteApiV1CustomformatBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CustomFormatBulkResourceSchema),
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
      includeArtist: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(AlbumResourcePagingResourceSchema),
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
  response: Schema.toStandardSchemaV1(AlbumResourceSchema),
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

export const getApiV1DiskspaceHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(DiskSpaceResourceSchema)),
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

export const getApiV1ConfigDownloadclientHandler = defineHandler({
  response: Schema.toStandardSchemaV1(DownloadClientConfigResourceSchema),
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
      includeArtist: Schema.optionalKey(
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
      includeAlbum: Schema.optionalKey(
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
      includeTrack: Schema.optionalKey(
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
      albumId: Schema.optionalKey(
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
      artistIds: Schema.optionalKey(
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
      quality: Schema.optionalKey(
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
      includeArtist: Schema.String.check(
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
      includeAlbum: Schema.String.check(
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
      includeTrack: Schema.String.check(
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

export const getApiV1HistoryArtistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      artistId: Schema.optionalKey(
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
      albumId: Schema.optionalKey(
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
      includeArtist: Schema.String.check(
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
      includeAlbum: Schema.String.check(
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
      includeTrack: Schema.String.check(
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

export const getApiV1ConfigHostHandler = defineHandler({
  response: Schema.toStandardSchemaV1(HostConfigResourceSchema),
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

export const getApiV1ImportlistexclusionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ImportListExclusionResourceSchema)),
})

export const postApiV1ImportlistexclusionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ImportListExclusionResourceSchema),
  response: Schema.toStandardSchemaV1(ImportListExclusionResourceSchema),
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

export const getApiV1ConfigIndexerHandler = defineHandler({
  response: Schema.toStandardSchemaV1(IndexerConfigResourceSchema),
})

export const getApiV1IndexerflagHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(IndexerFlagResourceSchema)),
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

export const getApiV1LanguageHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(LanguageResourceSchema)),
})

export const getApiV1LocalizationHandler = defineHandler({
  response: Schema.toStandardSchemaV1(LocalizationResourceSchema),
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
      artistId: Schema.optionalKey(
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

export const getApiV1MediacoverArtistArtistIdFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      artistId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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

export const getApiV1MediacoverAlbumAlbumIdFilenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      albumId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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

export const getApiV1ConfigMediamanagementHandler = defineHandler({
  response: Schema.toStandardSchemaV1(MediaManagementConfigResourceSchema),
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

export const getApiV1ConfigMetadataproviderHandler = defineHandler({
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
      includeArtist: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(AlbumResourcePagingResourceSchema),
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
  response: Schema.toStandardSchemaV1(AlbumResourceSchema),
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

export const getApiV1ConfigNamingHandler = defineHandler({
  response: Schema.toStandardSchemaV1(NamingConfigResourceSchema),
})

export const getApiV1ConfigNamingExamplesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      renameTracks: Schema.optionalKey(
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
      standardTrackFormat: Schema.optionalKey(Schema.String),
      multiDiscTrackFormat: Schema.optionalKey(Schema.String),
      artistFolderFormat: Schema.optionalKey(Schema.String),
      includeArtistName: Schema.optionalKey(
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
      includeAlbumTitle: Schema.optionalKey(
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
      includeUnknownArtistItems: Schema.String.check(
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
      includeArtist: Schema.String.check(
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
      includeAlbum: Schema.String.check(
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
      artistIds: Schema.optionalKey(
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
      protocol: Schema.optionalKey(DownloadProtocolSchema),
      quality: Schema.optionalKey(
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
      artistId: Schema.optionalKey(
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
      albumIds: Schema.optionalKey(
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
      includeArtist: Schema.String.check(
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
      includeAlbum: Schema.String.check(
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
      albumId: Schema.optionalKey(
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
      artistId: Schema.optionalKey(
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

export const getApiV1ReleaseprofileHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ReleaseProfileResourceSchema)),
})

export const postApiV1ReleaseprofileHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReleaseProfileResourceSchema),
  response: Schema.toStandardSchemaV1(ReleaseProfileResourceSchema),
})

export const postApiV1ReleasePushHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ReleaseResourceSchema),
  response: Schema.toStandardSchemaV1(ReleaseResourceSchema),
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

export const getApiV1RemotepathmappingHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(RemotePathMappingResourceSchema)),
})

export const postApiV1RemotepathmappingHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RemotePathMappingResourceSchema),
  response: Schema.toStandardSchemaV1(RemotePathMappingResourceSchema),
})

export const getApiV1RenameHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      artistId: Schema.optionalKey(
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
      albumId: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(RenameTrackResourceSchema)),
})

export const getApiV1RetagHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      artistId: Schema.optionalKey(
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
      albumId: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(RetagTrackResourceSchema)),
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

export const getApiV1RootfolderHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(RootFolderResourceSchema)),
})

export const postApiV1RootfolderHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RootFolderResourceSchema),
  response: Schema.toStandardSchemaV1(RootFolderResourceSchema),
})

export const getApiV1SearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ term: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(SearchResourceSchema)),
})

export const getApiV1SystemStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SystemResourceSchema),
})

export const getApiV1SystemRoutesHandler = defineHandler({})

export const getApiV1SystemRoutesDuplicateHandler = defineHandler({})

export const postApiV1SystemShutdownHandler = defineHandler({})

export const postApiV1SystemRestartHandler = defineHandler({})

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

export const getApiV1TagHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TagResourceSchema)),
})

export const postApiV1TagHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TagResourceSchema),
  response: Schema.toStandardSchemaV1(TagResourceSchema),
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

export const getApiV1TagDetailHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TagDetailsResourceSchema)),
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

export const getApiV1TrackHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      artistId: Schema.optionalKey(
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
      albumId: Schema.optionalKey(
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
      albumReleaseId: Schema.optionalKey(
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
      trackIds: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(TrackResourceSchema)),
})

export const getApiV1TrackIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(TrackResourceSchema),
})

export const getApiV1TrackfileIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(TrackFileResourceSchema),
})

export const putApiV1TrackfileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(TrackFileResourceSchema),
  response: Schema.toStandardSchemaV1(TrackFileResourceSchema),
})

export const deleteApiV1TrackfileIdHandler = defineHandler({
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

export const getApiV1TrackfileHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      artistId: Schema.optionalKey(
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
      trackFileIds: Schema.optionalKey(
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
      albumId: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(Schema.Array(TrackFileResourceSchema)),
})

export const putApiV1TrackfileEditorHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TrackFileListResourceSchema),
})

export const deleteApiV1TrackfileBulkHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TrackFileListResourceSchema),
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

export const getFeedV1CalendarLidarrIcsHandler = defineHandler({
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
      tags: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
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
    Schema.Struct({ path: Schema.String.check(Schema.isPattern(/^(?!api\/).*/)) }),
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
