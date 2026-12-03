import { Schema, SchemaTransformation } from 'effect'

export const AlbumAddTypeSchema = Schema.Literals(['automatic', 'manual']).annotate({
  identifier: 'AlbumAddType',
})

export type AlbumAddType = Schema.Schema.Type<typeof AlbumAddTypeSchema>

export const AddAlbumOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    addType: Schema.optionalKey(AlbumAddTypeSchema),
    searchForNewAlbum: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['addType', 'searchForNewAlbum'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AddAlbumOptions' })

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
]).annotate({ identifier: 'MonitorTypes' })

export type MonitorTypes = Schema.Schema.Type<typeof MonitorTypesSchema>

export const AddArtistOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    monitor: Schema.optionalKey(MonitorTypesSchema),
    albumsToMonitor: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    monitored: Schema.optionalKey(Schema.Boolean),
    searchForMissingAlbums: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['monitor', 'albumsToMonitor', 'monitored', 'searchForMissingAlbums'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AddArtistOptions' })

export type AddArtistOptions = Schema.Schema.Type<typeof AddArtistOptionsSchema>

export const MediumResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    mediumNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    mediumName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    mediumFormat: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['mediumNumber', 'mediumName', 'mediumFormat'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MediumResource' })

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
)
  .check(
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
  .annotate({ identifier: 'AlbumReleaseResource' })

export type AlbumReleaseResource = Schema.Schema.Type<typeof AlbumReleaseResourceSchema>

export const RatingsSchema = Schema.StructWithRest(
  Schema.Struct({
    votes: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    value: Schema.optionalKey(Schema.Number),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['votes', 'value'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Ratings' })

export type Ratings = Schema.Schema.Type<typeof RatingsSchema>

export const ArtistStatusTypeSchema = Schema.Literals(['continuing', 'ended', 'deleted']).annotate({
  identifier: 'ArtistStatusType',
})

export type ArtistStatusType = Schema.Schema.Type<typeof ArtistStatusTypeSchema>

export const LinksSchema = Schema.StructWithRest(
  Schema.Struct({
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['url', 'name'].includes(key))),
  )
  .annotate({ identifier: 'Links' })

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
]).annotate({ identifier: 'MediaCoverTypes' })

export type MediaCoverTypes = Schema.Schema.Type<typeof MediaCoverTypesSchema>

export const MediaCoverSchema = Schema.StructWithRest(
  Schema.Struct({
    url: Schema.optionalKey(Schema.NullOr(Schema.String)),
    coverType: Schema.optionalKey(MediaCoverTypesSchema),
    extension: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
    remoteUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['url', 'coverType', 'extension', 'remoteUrl'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MediaCover' })

export type MediaCover = Schema.Schema.Type<typeof MediaCoverSchema>

export const MemberSchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    instrument: Schema.optionalKey(Schema.NullOr(Schema.String)),
    images: Schema.optionalKey(Schema.NullOr(Schema.Array(MediaCoverSchema))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'instrument', 'images'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Member' })

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const NewItemMonitorTypesSchema = Schema.Literals(['all', 'none', 'new']).annotate({
  identifier: 'NewItemMonitorTypes',
})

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
)
  .check(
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
  .annotate({ identifier: 'ArtistStatisticsResource' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'trackFileCount',
          'trackCount',
          'totalTrackCount',
          'sizeOnDisk',
          'percentOfTracks',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AlbumStatisticsResource' })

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
)
  .check(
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
  .annotate({ identifier: 'AlbumResource' })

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
  )
    .check(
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
    .annotate({ identifier: 'ArtistResource' })

export type ArtistResource = Schema.Schema.Type<typeof ArtistResourceSchema>

export const SortDirectionSchema = Schema.Literals(['default', 'ascending', 'descending']).annotate(
  { identifier: 'SortDirection' },
)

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['page', 'pageSize', 'sortKey', 'sortDirection', 'totalRecords', 'records'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AlbumResourcePagingResource' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'monitored', 'albums'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AlbumStudioArtistResource' })

export type AlbumStudioArtistResource = Schema.Schema.Type<typeof AlbumStudioArtistResourceSchema>

export const MonitoringOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    monitor: Schema.optionalKey(MonitorTypesSchema),
    albumsToMonitor: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    monitored: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['monitor', 'albumsToMonitor', 'monitored'].includes(key)),
    ),
  )
  .annotate({ identifier: 'MonitoringOptions' })

export type MonitoringOptions = Schema.Schema.Type<typeof MonitoringOptionsSchema>

export const AlbumStudioResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    artist: Schema.optionalKey(Schema.NullOr(Schema.Array(AlbumStudioArtistResourceSchema))),
    monitoringOptions: Schema.optionalKey(MonitoringOptionsSchema),
    monitorNewItems: Schema.optionalKey(NewItemMonitorTypesSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['artist', 'monitoringOptions', 'monitorNewItems'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AlbumStudioResource' })

export type AlbumStudioResource = Schema.Schema.Type<typeof AlbumStudioResourceSchema>

export const AlbumsMonitoredResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    albumIds: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32()))),
    ),
    monitored: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['albumIds', 'monitored'].includes(key)),
    ),
  )
  .annotate({ identifier: 'AlbumsMonitoredResource' })

export type AlbumsMonitoredResource = Schema.Schema.Type<typeof AlbumsMonitoredResourceSchema>

export const AllowFingerprintingSchema = Schema.Literals([
  'never',
  'newFiles',
  'allFiles',
]).annotate({ identifier: 'AllowFingerprinting' })

export type AllowFingerprinting = Schema.Schema.Type<typeof AllowFingerprintingSchema>

export const ApplyTagsSchema = Schema.Literals(['add', 'remove', 'replace']).annotate({
  identifier: 'ApplyTags',
})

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
)
  .check(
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
  .annotate({ identifier: 'ArtistEditorResource' })

export type ArtistEditorResource = Schema.Schema.Type<typeof ArtistEditorResourceSchema>

export const ArtistTitleInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    titleWithoutYear: Schema.optionalKey(Schema.NullOr(Schema.String)),
    year: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['title', 'titleWithoutYear', 'year'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ArtistTitleInfo' })

export type ArtistTitleInfo = Schema.Schema.Type<typeof ArtistTitleInfoSchema>

export const AuthenticationRequiredTypeSchema = Schema.Literals([
  'enabled',
  'disabledForLocalAddresses',
]).annotate({ identifier: 'AuthenticationRequiredType' })

export type AuthenticationRequiredType = Schema.Schema.Type<typeof AuthenticationRequiredTypeSchema>

export const AuthenticationTypeSchema = Schema.Literals([
  'none',
  'basic',
  'forms',
  'external',
]).annotate({ identifier: 'AuthenticationType' })

export type AuthenticationType = Schema.Schema.Type<typeof AuthenticationTypeSchema>

export const SelectOptionSchema = Schema.StructWithRest(
  Schema.Struct({
    value: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    order: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    hint: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['value', 'name', 'order', 'hint'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SelectOption' })

export type SelectOption = Schema.Schema.Type<typeof SelectOptionSchema>

export const PrivacyLevelSchema = Schema.Literals([
  'normal',
  'password',
  'apiKey',
  'userName',
]).annotate({ identifier: 'PrivacyLevel' })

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
)
  .check(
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
  .annotate({ identifier: 'Field' })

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
)
  .check(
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
  .annotate({ identifier: 'AutoTaggingSpecificationSchema' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'removeTagsAutomatically', 'tags', 'specifications'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AutoTaggingResource' })

export type AutoTaggingResource = Schema.Schema.Type<typeof AutoTaggingResourceSchema>

export const BackupTypeSchema = Schema.Literals(['scheduled', 'manual', 'update']).annotate({
  identifier: 'BackupType',
})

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'path', 'type', 'size', 'time'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BackupResource' })

export type BackupResource = Schema.Schema.Type<typeof BackupResourceSchema>

export const BlocklistBulkResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ids'].includes(key))))
  .annotate({ identifier: 'BlocklistBulkResource' })

export type BlocklistBulkResource = Schema.Schema.Type<typeof BlocklistBulkResourceSchema>

export const QualitySchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ identifier: 'Quality' })

export type Quality = Schema.Schema.Type<typeof QualitySchema>

export const RevisionSchema = Schema.StructWithRest(
  Schema.Struct({
    version: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    real: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    isRepack: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['version', 'real', 'isRepack'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Revision' })

export type Revision = Schema.Schema.Type<typeof RevisionSchema>

export const QualityModelSchema = Schema.StructWithRest(
  Schema.Struct({
    quality: Schema.optionalKey(QualitySchema),
    revision: Schema.optionalKey(RevisionSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['quality', 'revision'].includes(key)),
    ),
  )
  .annotate({ identifier: 'QualityModel' })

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
)
  .check(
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
  .annotate({ identifier: 'CustomFormatSpecificationSchema' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'includeCustomFormatWhenRenaming', 'specifications'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'CustomFormatResource' })

export type CustomFormatResource = Schema.Schema.Type<typeof CustomFormatResourceSchema>

export const DownloadProtocolSchema = Schema.Literals(['unknown', 'usenet', 'torrent']).annotate({
  identifier: 'DownloadProtocol',
})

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
)
  .check(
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
  .annotate({ identifier: 'BlocklistResource' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['page', 'pageSize', 'sortKey', 'sortDirection', 'totalRecords', 'records'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'BlocklistResourcePagingResource' })

export type BlocklistResourcePagingResource = Schema.Schema.Type<
  typeof BlocklistResourcePagingResourceSchema
>

export const CertificateValidationTypeSchema = Schema.Literals([
  'enabled',
  'disabledForLocalAddresses',
  'disabled',
]).annotate({ identifier: 'CertificateValidationType' })

export type CertificateValidationType = Schema.Schema.Type<typeof CertificateValidationTypeSchema>

export const CommandTriggerSchema = Schema.Literals([
  'unspecified',
  'manual',
  'scheduled',
]).annotate({ identifier: 'CommandTrigger' })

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
)
  .check(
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
  .annotate({ identifier: 'Command' })

export type Command = Schema.Schema.Type<typeof CommandSchema>

export const CommandPrioritySchema = Schema.Literals(['normal', 'high', 'low']).annotate({
  identifier: 'CommandPriority',
})

export type CommandPriority = Schema.Schema.Type<typeof CommandPrioritySchema>

export const CommandStatusSchema = Schema.Literals([
  'queued',
  'started',
  'completed',
  'failed',
  'aborted',
  'cancelled',
  'orphaned',
]).annotate({ identifier: 'CommandStatus' })

export type CommandStatus = Schema.Schema.Type<typeof CommandStatusSchema>

export const CommandResultSchema = Schema.Literals([
  'unknown',
  'successful',
  'unsuccessful',
]).annotate({ identifier: 'CommandResult' })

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
)
  .check(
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
  .annotate({ identifier: 'CommandResource' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'type', 'label', 'filters'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CustomFilterResource' })

export type CustomFilterResource = Schema.Schema.Type<typeof CustomFilterResourceSchema>

export const CustomFormatBulkResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())).check(Schema.isUnique())),
    ),
    includeCustomFormatWhenRenaming: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['ids', 'includeCustomFormatWhenRenaming'].includes(key)),
    ),
  )
  .annotate({ identifier: 'CustomFormatBulkResource' })

export type CustomFormatBulkResource = Schema.Schema.Type<typeof CustomFormatBulkResourceSchema>

export const DatabaseTypeSchema = Schema.Literals(['sqLite', 'postgreSQL']).annotate({
  identifier: 'DatabaseType',
})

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
)
  .check(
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
  .annotate({ identifier: 'DelayProfileResource' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'path', 'label', 'freeSpace', 'totalSpace'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'DiskSpaceResource' })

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
)
  .check(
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
  .annotate({ identifier: 'DownloadClientBulkResource' })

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
)
  .check(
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
  .annotate({ identifier: 'DownloadClientConfigResource' })

export type DownloadClientConfigResource = Schema.Schema.Type<
  typeof DownloadClientConfigResourceSchema
>

export const ProviderMessageTypeSchema = Schema.Literals(['info', 'warning', 'error']).annotate({
  identifier: 'ProviderMessageType',
})

export type ProviderMessageType = Schema.Schema.Type<typeof ProviderMessageTypeSchema>

export const ProviderMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    message: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(ProviderMessageTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['message', 'type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ProviderMessage' })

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
  )
    .check(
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
    .annotate({ identifier: 'DownloadClientResource' })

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
]).annotate({ identifier: 'EntityHistoryEventType' })

export type EntityHistoryEventType = Schema.Schema.Type<typeof EntityHistoryEventTypeSchema>

export const FileDateTypeSchema = Schema.Literals(['none', 'albumReleaseDate']).annotate({
  identifier: 'FileDateType',
})

export type FileDateType = Schema.Schema.Type<typeof FileDateTypeSchema>

export const HealthCheckResultSchema = Schema.Literals([
  'ok',
  'notice',
  'warning',
  'error',
]).annotate({ identifier: 'HealthCheckResult' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'source', 'type', 'message', 'wikiUrl'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'HealthResource' })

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
)
  .check(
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
  .annotate({ identifier: 'MediaInfoResource' })

export type MediaInfoResource = Schema.Schema.Type<typeof MediaInfoResourceSchema>

export const IsoCountrySchema = Schema.StructWithRest(
  Schema.Struct({
    twoLetterCode: Schema.optionalKey(Schema.NullOr(Schema.String)),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['twoLetterCode', 'name'].includes(key)),
    ),
  )
  .annotate({ identifier: 'IsoCountry' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['audioFormat', 'audioBitrate', 'audioChannels', 'audioBits', 'audioSampleRate'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'MediaInfoModel' })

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
)
  .check(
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
  .annotate({ identifier: 'ParsedTrackInfo' })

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
)
  .check(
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
  .annotate({ identifier: 'TrackFileResource' })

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
)
  .check(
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
  .annotate({ identifier: 'TrackResource' })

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
)
  .check(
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
  .annotate({ identifier: 'HistoryResource' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['page', 'pageSize', 'sortKey', 'sortDirection', 'totalRecords', 'records'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'HistoryResourcePagingResource' })

export type HistoryResourcePagingResource = Schema.Schema.Type<
  typeof HistoryResourcePagingResourceSchema
>

export const UpdateMechanismSchema = Schema.Literals([
  'builtIn',
  'script',
  'external',
  'apt',
  'docker',
]).annotate({ identifier: 'UpdateMechanism' })

export type UpdateMechanism = Schema.Schema.Type<typeof UpdateMechanismSchema>

export const ProxyTypeSchema = Schema.Literals(['http', 'socks4', 'socks5']).annotate({
  identifier: 'ProxyType',
})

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
)
  .check(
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
  .annotate({ identifier: 'HostConfigResource' })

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
)
  .check(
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
  .annotate({ identifier: 'ImportListBulkResource' })

export type ImportListBulkResource = Schema.Schema.Type<typeof ImportListBulkResourceSchema>

export const ImportListExclusionResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    foreignId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    artistName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'foreignId', 'artistName'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ImportListExclusionResource' })

export type ImportListExclusionResource = Schema.Schema.Type<
  typeof ImportListExclusionResourceSchema
>

export const ImportListMonitorTypeSchema = Schema.Literals([
  'none',
  'specificAlbum',
  'entireArtist',
]).annotate({ identifier: 'ImportListMonitorType' })

export type ImportListMonitorType = Schema.Schema.Type<typeof ImportListMonitorTypeSchema>

export const ImportListTypeSchema = Schema.Literals([
  'program',
  'spotify',
  'lastFm',
  'other',
  'advanced',
]).annotate({ identifier: 'ImportListType' })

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
  )
    .check(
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
    .annotate({ identifier: 'ImportListResource' })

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
)
  .check(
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
  .annotate({ identifier: 'IndexerBulkResource' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'minimumAge', 'maximumSize', 'retention', 'rssSyncInterval'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'IndexerConfigResource' })

export type IndexerConfigResource = Schema.Schema.Type<typeof IndexerConfigResourceSchema>

export const IndexerFlagResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nameLower: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'nameLower'].includes(key)),
    ),
  )
  .annotate({ identifier: 'IndexerFlagResource' })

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
  )
    .check(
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
    .annotate({ identifier: 'IndexerResource' })

export type IndexerResource = Schema.Schema.Type<typeof IndexerResourceSchema>

export const LanguageResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    nameLower: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ readOnly: true })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'name', 'nameLower'].includes(key)),
    ),
  )
  .annotate({ identifier: 'LanguageResource' })

export type LanguageResource = Schema.Schema.Type<typeof LanguageResourceSchema>

export const LocalizationResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    strings: Schema.optionalKey(
      Schema.NullOr(Schema.Record(Schema.String, Schema.NullOr(Schema.String))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'strings'].includes(key)),
    ),
  )
  .annotate({ identifier: 'LocalizationResource' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'filename', 'lastWriteTime', 'contentsUrl', 'downloadUrl'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LogFileResource' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'id',
          'time',
          'exception',
          'exceptionType',
          'level',
          'logger',
          'message',
          'method',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LogResource' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['page', 'pageSize', 'sortKey', 'sortDirection', 'totalRecords', 'records'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'LogResourcePagingResource' })

export type LogResourcePagingResource = Schema.Schema.Type<typeof LogResourcePagingResourceSchema>

export const RejectionTypeSchema = Schema.Literals(['permanent', 'temporary']).annotate({
  identifier: 'RejectionType',
})

export type RejectionType = Schema.Schema.Type<typeof RejectionTypeSchema>

export const RejectionSchema = Schema.StructWithRest(
  Schema.Struct({
    reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
    type: Schema.optionalKey(RejectionTypeSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['reason', 'type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'Rejection' })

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
)
  .check(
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
  .annotate({ identifier: 'ManualImportResource' })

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
)
  .check(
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
  .annotate({ identifier: 'ManualImportUpdateResource' })

export type ManualImportUpdateResource = Schema.Schema.Type<typeof ManualImportUpdateResourceSchema>

export const ProperDownloadTypesSchema = Schema.Literals([
  'preferAndUpgrade',
  'doNotUpgrade',
  'doNotPrefer',
]).annotate({ identifier: 'ProperDownloadTypes' })

export type ProperDownloadTypes = Schema.Schema.Type<typeof ProperDownloadTypesSchema>

export const RescanAfterRefreshTypeSchema = Schema.Literals([
  'always',
  'afterManual',
  'never',
]).annotate({ identifier: 'RescanAfterRefreshType' })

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
)
  .check(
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
  .annotate({ identifier: 'MediaManagementConfigResource' })

export type MediaManagementConfigResource = Schema.Schema.Type<
  typeof MediaManagementConfigResourceSchema
>

export const PrimaryAlbumTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ identifier: 'PrimaryAlbumType' })

export type PrimaryAlbumType = Schema.Schema.Type<typeof PrimaryAlbumTypeSchema>

export const ProfilePrimaryAlbumTypeItemResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    albumType: Schema.optionalKey(PrimaryAlbumTypeSchema),
    allowed: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'albumType', 'allowed'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ProfilePrimaryAlbumTypeItemResource' })

export type ProfilePrimaryAlbumTypeItemResource = Schema.Schema.Type<
  typeof ProfilePrimaryAlbumTypeItemResourceSchema
>

export const SecondaryAlbumTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ identifier: 'SecondaryAlbumType' })

export type SecondaryAlbumType = Schema.Schema.Type<typeof SecondaryAlbumTypeSchema>

export const ProfileSecondaryAlbumTypeItemResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    albumType: Schema.optionalKey(SecondaryAlbumTypeSchema),
    allowed: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'albumType', 'allowed'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ProfileSecondaryAlbumTypeItemResource' })

export type ProfileSecondaryAlbumTypeItemResource = Schema.Schema.Type<
  typeof ProfileSecondaryAlbumTypeItemResourceSchema
>

export const ReleaseStatusSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'name'].includes(key))),
  )
  .annotate({ identifier: 'ReleaseStatus' })

export type ReleaseStatus = Schema.Schema.Type<typeof ReleaseStatusSchema>

export const ProfileReleaseStatusItemResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    releaseStatus: Schema.optionalKey(ReleaseStatusSchema),
    allowed: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'releaseStatus', 'allowed'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ProfileReleaseStatusItemResource' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'primaryAlbumTypes', 'secondaryAlbumTypes', 'releaseStatuses'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MetadataProfileResource' })

export type MetadataProfileResource = Schema.Schema.Type<typeof MetadataProfileResourceSchema>

export const WriteAudioTagsTypeSchema = Schema.Literals([
  'no',
  'newFiles',
  'allFiles',
  'sync',
]).annotate({ identifier: 'WriteAudioTagsType' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'metadataSource', 'writeAudioTags', 'scrubAudioTags', 'embedCoverArt'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MetadataProviderConfigResource' })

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
  )
    .check(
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
    .annotate({ identifier: 'MetadataResource' })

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
)
  .check(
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
  .annotate({ identifier: 'NamingConfigResource' })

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
  )
    .check(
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
    .annotate({ identifier: 'NotificationResource' })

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
)
  .check(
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
  .annotate({ identifier: 'ParsedAlbumInfo' })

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
)
  .check(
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
  .annotate({ identifier: 'ParseResource' })

export type ParseResource = Schema.Schema.Type<typeof ParseResourceSchema>

export const PingResourceSchema = Schema.StructWithRest(
  Schema.Struct({ status: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['status'].includes(key))))
  .annotate({ identifier: 'PingResource' })

export type PingResource = Schema.Schema.Type<typeof PingResourceSchema>

export const ProfileFormatItemResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    format: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    score: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'format', 'name', 'score'].includes(key)),
    ),
  )
  .annotate({ identifier: 'ProfileFormatItemResource' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'quality', 'title', 'weight', 'minSize', 'maxSize', 'preferredSize'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'QualityDefinitionResource' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'name', 'quality', 'items', 'allowed'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'QualityProfileQualityItemResource' })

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
)
  .check(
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
  .annotate({ identifier: 'QualityProfileResource' })

export type QualityProfileResource = Schema.Schema.Type<typeof QualityProfileResourceSchema>

export const QueueBulkResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    ids: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Number.check(Schema.isInt32())))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ids'].includes(key))))
  .annotate({ identifier: 'QueueBulkResource' })

export type QueueBulkResource = Schema.Schema.Type<typeof QueueBulkResourceSchema>

export const TrackedDownloadStatusSchema = Schema.Literals(['ok', 'warning', 'error']).annotate({
  identifier: 'TrackedDownloadStatus',
})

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
]).annotate({ identifier: 'TrackedDownloadState' })

export type TrackedDownloadState = Schema.Schema.Type<typeof TrackedDownloadStateSchema>

export const TrackedDownloadStatusMessageSchema = Schema.StructWithRest(
  Schema.Struct({
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
    messages: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['title', 'messages'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TrackedDownloadStatusMessage' })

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
)
  .check(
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
  .annotate({ identifier: 'QueueResource' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['page', 'pageSize', 'sortKey', 'sortDirection', 'totalRecords', 'records'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'QueueResourcePagingResource' })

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
)
  .check(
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
  .annotate({ identifier: 'QueueStatusResource' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'enabled', 'required', 'ignored', 'indexerId', 'tags'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ReleaseProfileResource' })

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
)
  .check(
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
  .annotate({ identifier: 'ReleaseResource' })

export type ReleaseResource = Schema.Schema.Type<typeof ReleaseResourceSchema>

export const RemotePathMappingResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    host: Schema.optionalKey(Schema.NullOr(Schema.String)),
    remotePath: Schema.optionalKey(Schema.NullOr(Schema.String)),
    localPath: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'host', 'remotePath', 'localPath'].includes(key)),
    ),
  )
  .annotate({ identifier: 'RemotePathMappingResource' })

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
)
  .check(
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
  .annotate({ identifier: 'RenameTrackResource' })

export type RenameTrackResource = Schema.Schema.Type<typeof RenameTrackResourceSchema>

export const TagDifferenceSchema = Schema.StructWithRest(
  Schema.Struct({
    field: Schema.optionalKey(Schema.NullOr(Schema.String)),
    oldValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
    newValue: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['field', 'oldValue', 'newValue'].includes(key)),
    ),
  )
  .annotate({ identifier: 'TagDifference' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'artistId', 'albumId', 'trackNumbers', 'trackFileId', 'path', 'changes'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'RetagTrackResource' })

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
)
  .check(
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
  .annotate({ identifier: 'RootFolderResource' })

export type RootFolderResource = Schema.Schema.Type<typeof RootFolderResourceSchema>

export const RuntimeModeSchema = Schema.Literals(['console', 'service', 'tray']).annotate({
  identifier: 'RuntimeMode',
})

export type RuntimeMode = Schema.Schema.Type<typeof RuntimeModeSchema>

export const SearchResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    foreignId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    artist: Schema.optionalKey(ArtistResourceSchema),
    album: Schema.optionalKey(AlbumResourceSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'foreignId', 'artist', 'album'].includes(key)),
    ),
  )
  .annotate({ identifier: 'SearchResource' })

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
)
  .check(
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
  .annotate({ identifier: 'SystemResource' })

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
)
  .check(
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
  .annotate({ identifier: 'TagDetailsResource' })

export type TagDetailsResource = Schema.Schema.Type<typeof TagDetailsResourceSchema>

export const TagResourceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    label: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['id', 'label'].includes(key))),
  )
  .annotate({ identifier: 'TagResource' })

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
)
  .check(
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
  .annotate({ identifier: 'TaskResource' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['trackFileIds', 'quality', 'sceneName', 'releaseGroup'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'TrackFileListResource' })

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
)
  .check(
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
  .annotate({ identifier: 'UiConfigResource' })

export type UiConfigResource = Schema.Schema.Type<typeof UiConfigResourceSchema>

export const UpdateChangesSchema = Schema.StructWithRest(
  Schema.Struct({
    new: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    fixed: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['new', 'fixed'].includes(key))),
  )
  .annotate({ identifier: 'UpdateChanges' })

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
)
  .check(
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
  .annotate({ identifier: 'UpdateResource' })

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
