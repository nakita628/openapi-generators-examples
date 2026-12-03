import { type, scope } from 'arktype'

export const AlbumAddTypeSchema = type("'automatic' | 'manual'")

export type AlbumAddTypeSchema = typeof AlbumAddTypeSchema.infer

export const AddAlbumOptionsSchema = type({
  'addType?': AlbumAddTypeSchema,
  'searchForNewAlbum?': 'boolean',
  '+': 'reject',
})

export type AddAlbumOptionsSchema = typeof AddAlbumOptionsSchema.infer

export const MonitorTypesSchema = type(
  "'all' | 'future' | 'missing' | 'existing' | 'latest' | 'first' | 'none' | 'unknown'",
)

export type MonitorTypesSchema = typeof MonitorTypesSchema.infer

export const AddArtistOptionsSchema = type({
  'monitor?': MonitorTypesSchema,
  'albumsToMonitor?': 'string[] | null',
  'monitored?': 'boolean',
  'searchForMissingAlbums?': 'boolean',
  '+': 'reject',
})

export type AddArtistOptionsSchema = typeof AddArtistOptionsSchema.infer

export const MediumResourceSchema = type({
  'mediumNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mediumName?': 'string | null',
  'mediumFormat?': 'string | null',
  '+': 'reject',
})

export type MediumResourceSchema = typeof MediumResourceSchema.infer

export const AlbumReleaseResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'albumId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'foreignReleaseId?': 'string | null',
  'title?': 'string | null',
  'status?': 'string | null',
  'duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'trackCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'media?': type(type(MediumResourceSchema).array()).or('null'),
  'mediumCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'disambiguation?': 'string | null',
  'country?': 'string[] | null',
  'label?': 'string[] | null',
  'format?': 'string | null',
  'monitored?': 'boolean',
  '+': 'reject',
})

export type AlbumReleaseResourceSchema = typeof AlbumReleaseResourceSchema.infer

export const RatingsSchema = type({
  'votes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'value?': 'number',
  '+': 'reject',
})

export type RatingsSchema = typeof RatingsSchema.infer

export const ArtistStatusTypeSchema = type("'continuing' | 'ended' | 'deleted'")

export type ArtistStatusTypeSchema = typeof ArtistStatusTypeSchema.infer

export const LinksSchema = type({
  'url?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type LinksSchema = typeof LinksSchema.infer

export const MediaCoverTypesSchema = type(
  "'unknown' | 'poster' | 'banner' | 'fanart' | 'screenshot' | 'headshot' | 'cover' | 'disc' | 'logo' | 'clearlogo'",
)

export type MediaCoverTypesSchema = typeof MediaCoverTypesSchema.infer

export const MediaCoverSchema = type({
  'url?': 'string | null',
  'coverType?': MediaCoverTypesSchema,
  'extension?': 'string | null',
  'remoteUrl?': 'string | null',
  '+': 'reject',
})

export type MediaCoverSchema = typeof MediaCoverSchema.infer

export const MemberSchema = type({
  'name?': 'string | null',
  'instrument?': 'string | null',
  'images?': type(type(MediaCoverSchema).array()).or('null'),
  '+': 'reject',
})

export type MemberSchema = typeof MemberSchema.infer

export const NewItemMonitorTypesSchema = type("'all' | 'none' | 'new'")

export type NewItemMonitorTypesSchema = typeof NewItemMonitorTypesSchema.infer

export const ArtistStatisticsResourceSchema = type({
  'albumCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'trackFileCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'trackCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalTrackCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sizeOnDisk?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'percentOfTracks?': 'number',
  '+': 'reject',
})

export type ArtistStatisticsResourceSchema = typeof ArtistStatisticsResourceSchema.infer

export const AlbumStatisticsResourceSchema = type({
  'trackFileCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'trackCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalTrackCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sizeOnDisk?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'percentOfTracks?': 'number',
  '+': 'reject',
})

export type AlbumStatisticsResourceSchema = typeof AlbumStatisticsResourceSchema.infer

export const AlbumResourceSchema = scope({
  RatingsSchema: RatingsSchema,
  AlbumReleaseResourceSchema: AlbumReleaseResourceSchema,
  MediumResourceSchema: MediumResourceSchema,
  MediaCoverSchema: MediaCoverSchema,
  LinksSchema: LinksSchema,
  AlbumStatisticsResourceSchema: AlbumStatisticsResourceSchema,
  AddAlbumOptionsSchema: AddAlbumOptionsSchema,
  ArtistStatusTypeSchema: ArtistStatusTypeSchema,
  MemberSchema: MemberSchema,
  NewItemMonitorTypesSchema: NewItemMonitorTypesSchema,
  AddArtistOptionsSchema: AddArtistOptionsSchema,
  ArtistStatisticsResourceSchema: ArtistStatisticsResourceSchema,
  ArtistResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'status?': 'ArtistStatusTypeSchema',
    'ended?': 'boolean',
    'artistName?': 'string | null',
    'foreignArtistId?': 'string | null',
    'mbId?': 'string | null',
    'tadbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'discogsId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'allMusicId?': 'string | null',
    'overview?': 'string | null',
    'artistType?': 'string | null',
    'disambiguation?': 'string | null',
    'links?': 'LinksSchema[] | null',
    'nextAlbum?': 'AlbumResourceSchema',
    'lastAlbum?': 'AlbumResourceSchema',
    'images?': 'MediaCoverSchema[] | null',
    'members?': 'MemberSchema[] | null',
    'remotePoster?': 'string | null',
    'path?': 'string | null',
    'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'monitored?': 'boolean',
    'monitorNewItems?': 'NewItemMonitorTypesSchema',
    'rootFolderPath?': 'string | null',
    'folder?': 'string | null',
    'genres?': 'string[] | null',
    'cleanName?': 'string | null',
    'sortName?': 'string | null',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'addOptions?': 'AddArtistOptionsSchema',
    'ratings?': 'RatingsSchema',
    'statistics?': 'ArtistStatisticsResourceSchema',
    '+': 'reject',
  },
  AlbumResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'title?': 'string | null',
    'disambiguation?': 'string | null',
    'overview?': 'string | null',
    'artistId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignAlbumId?': 'string | null',
    'monitored?': 'boolean',
    'anyReleaseOk?': 'boolean',
    'profileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'albumType?': 'string | null',
    'secondaryTypes?': 'string[] | null',
    'mediumCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'ratings?': 'RatingsSchema',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'releases?': 'AlbumReleaseResourceSchema[] | null',
    'genres?': 'string[] | null',
    'media?': 'MediumResourceSchema[] | null',
    'artist?': 'ArtistResourceSchema',
    'images?': 'MediaCoverSchema[] | null',
    'links?': 'LinksSchema[] | null',
    'lastSearchTime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'statistics?': 'AlbumStatisticsResourceSchema',
    'addOptions?': 'AddAlbumOptionsSchema',
    'remoteCover?': 'string | null',
    '+': 'reject',
  },
}).export().AlbumResourceSchema

export type AlbumResourceSchema = typeof AlbumResourceSchema.infer

export const ArtistResourceSchema = scope({
  RatingsSchema: RatingsSchema,
  AlbumReleaseResourceSchema: AlbumReleaseResourceSchema,
  MediumResourceSchema: MediumResourceSchema,
  MediaCoverSchema: MediaCoverSchema,
  LinksSchema: LinksSchema,
  AlbumStatisticsResourceSchema: AlbumStatisticsResourceSchema,
  AddAlbumOptionsSchema: AddAlbumOptionsSchema,
  ArtistStatusTypeSchema: ArtistStatusTypeSchema,
  MemberSchema: MemberSchema,
  NewItemMonitorTypesSchema: NewItemMonitorTypesSchema,
  AddArtistOptionsSchema: AddArtistOptionsSchema,
  ArtistStatisticsResourceSchema: ArtistStatisticsResourceSchema,
  ArtistResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'status?': 'ArtistStatusTypeSchema',
    'ended?': 'boolean',
    'artistName?': 'string | null',
    'foreignArtistId?': 'string | null',
    'mbId?': 'string | null',
    'tadbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'discogsId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'allMusicId?': 'string | null',
    'overview?': 'string | null',
    'artistType?': 'string | null',
    'disambiguation?': 'string | null',
    'links?': 'LinksSchema[] | null',
    'nextAlbum?': 'AlbumResourceSchema',
    'lastAlbum?': 'AlbumResourceSchema',
    'images?': 'MediaCoverSchema[] | null',
    'members?': 'MemberSchema[] | null',
    'remotePoster?': 'string | null',
    'path?': 'string | null',
    'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'monitored?': 'boolean',
    'monitorNewItems?': 'NewItemMonitorTypesSchema',
    'rootFolderPath?': 'string | null',
    'folder?': 'string | null',
    'genres?': 'string[] | null',
    'cleanName?': 'string | null',
    'sortName?': 'string | null',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'added?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'addOptions?': 'AddArtistOptionsSchema',
    'ratings?': 'RatingsSchema',
    'statistics?': 'ArtistStatisticsResourceSchema',
    '+': 'reject',
  },
  AlbumResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'title?': 'string | null',
    'disambiguation?': 'string | null',
    'overview?': 'string | null',
    'artistId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'foreignAlbumId?': 'string | null',
    'monitored?': 'boolean',
    'anyReleaseOk?': 'boolean',
    'profileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'albumType?': 'string | null',
    'secondaryTypes?': 'string[] | null',
    'mediumCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'ratings?': 'RatingsSchema',
    'releaseDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'releases?': 'AlbumReleaseResourceSchema[] | null',
    'genres?': 'string[] | null',
    'media?': 'MediumResourceSchema[] | null',
    'artist?': 'ArtistResourceSchema',
    'images?': 'MediaCoverSchema[] | null',
    'links?': 'LinksSchema[] | null',
    'lastSearchTime?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).or('null'),
    'statistics?': 'AlbumStatisticsResourceSchema',
    'addOptions?': 'AddAlbumOptionsSchema',
    'remoteCover?': 'string | null',
    '+': 'reject',
  },
}).export().ArtistResourceSchema

export type ArtistResourceSchema = typeof ArtistResourceSchema.infer

export const SortDirectionSchema = type("'default' | 'ascending' | 'descending'")

export type SortDirectionSchema = typeof SortDirectionSchema.infer

export const AlbumResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(AlbumResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type AlbumResourcePagingResourceSchema = typeof AlbumResourcePagingResourceSchema.infer

export const AlbumStudioArtistResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'monitored?': 'boolean | null',
  'albums?': type(type(AlbumResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type AlbumStudioArtistResourceSchema = typeof AlbumStudioArtistResourceSchema.infer

export const MonitoringOptionsSchema = type({
  'monitor?': MonitorTypesSchema,
  'albumsToMonitor?': 'string[] | null',
  'monitored?': 'boolean',
  '+': 'reject',
})

export type MonitoringOptionsSchema = typeof MonitoringOptionsSchema.infer

export const AlbumStudioResourceSchema = type({
  'artist?': type(type(AlbumStudioArtistResourceSchema).array()).or('null'),
  'monitoringOptions?': MonitoringOptionsSchema,
  'monitorNewItems?': NewItemMonitorTypesSchema,
  '+': 'reject',
})

export type AlbumStudioResourceSchema = typeof AlbumStudioResourceSchema.infer

export const AlbumsMonitoredResourceSchema = type({
  'albumIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'monitored?': 'boolean',
  '+': 'reject',
})

export type AlbumsMonitoredResourceSchema = typeof AlbumsMonitoredResourceSchema.infer

export const AllowFingerprintingSchema = type("'never' | 'newFiles' | 'allFiles'")

export type AllowFingerprintingSchema = typeof AllowFingerprintingSchema.infer

export const ApplyTagsSchema = type("'add' | 'remove' | 'replace'")

export type ApplyTagsSchema = typeof ApplyTagsSchema.infer

export const ArtistEditorResourceSchema = type({
  'artistIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'monitored?': 'boolean | null',
  'monitorNewItems?': NewItemMonitorTypesSchema,
  'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'rootFolderPath?': 'string | null',
  'tags?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'applyTags?': ApplyTagsSchema,
  'moveFiles?': 'boolean',
  'deleteFiles?': 'boolean',
  'addImportListExclusion?': 'boolean',
  '+': 'reject',
})

export type ArtistEditorResourceSchema = typeof ArtistEditorResourceSchema.infer

export const ArtistTitleInfoSchema = type({
  'title?': 'string | null',
  'titleWithoutYear?': 'string | null',
  'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ArtistTitleInfoSchema = typeof ArtistTitleInfoSchema.infer

export const AuthenticationRequiredTypeSchema = type("'enabled' | 'disabledForLocalAddresses'")

export type AuthenticationRequiredTypeSchema = typeof AuthenticationRequiredTypeSchema.infer

export const AuthenticationTypeSchema = type("'none' | 'basic' | 'forms' | 'external'")

export type AuthenticationTypeSchema = typeof AuthenticationTypeSchema.infer

export const SelectOptionSchema = type({
  'value?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hint?': 'string | null',
  '+': 'reject',
})

export type SelectOptionSchema = typeof SelectOptionSchema.infer

export const PrivacyLevelSchema = type("'normal' | 'password' | 'apiKey' | 'userName'")

export type PrivacyLevelSchema = typeof PrivacyLevelSchema.infer

export const FieldSchema = type({
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'label?': 'string | null',
  'unit?': 'string | null',
  'helpText?': 'string | null',
  'helpTextWarning?': 'string | null',
  'helpLink?': 'string | null',
  'value?': 'unknown | null',
  'type?': 'string | null',
  'advanced?': 'boolean',
  'selectOptions?': type(type(SelectOptionSchema).array()).or('null'),
  'selectOptionsProviderAction?': 'string | null',
  'section?': 'string | null',
  'hidden?': 'string | null',
  'privacy?': PrivacyLevelSchema,
  'placeholder?': 'string | null',
  'isFloat?': 'boolean',
  '+': 'reject',
})

export type FieldSchema = typeof FieldSchema.infer

export const AutoTaggingSpecificationSchemaSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'implementation?': 'string | null',
  'implementationName?': 'string | null',
  'negate?': 'boolean',
  'required?': 'boolean',
  'fields?': type(type(FieldSchema).array()).or('null'),
  '+': 'reject',
})

export type AutoTaggingSpecificationSchemaSchema = typeof AutoTaggingSpecificationSchemaSchema.infer

export const AutoTaggingResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'removeTagsAutomatically?': 'boolean',
  'tags?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'specifications?': type(type(AutoTaggingSpecificationSchemaSchema).array()).or('null'),
  '+': 'reject',
})

export type AutoTaggingResourceSchema = typeof AutoTaggingResourceSchema.infer

export const BackupTypeSchema = type("'scheduled' | 'manual' | 'update'")

export type BackupTypeSchema = typeof BackupTypeSchema.infer

export const BackupResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'path?': 'string | null',
  'type?': BackupTypeSchema,
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type BackupResourceSchema = typeof BackupResourceSchema.infer

export const BlocklistBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  '+': 'reject',
})

export type BlocklistBulkResourceSchema = typeof BlocklistBulkResourceSchema.infer

export const QualitySchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type QualitySchema = typeof QualitySchema.infer

export const RevisionSchema = type({
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'real?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isRepack?': 'boolean',
  '+': 'reject',
})

export type RevisionSchema = typeof RevisionSchema.infer

export const QualityModelSchema = type({
  'quality?': QualitySchema,
  'revision?': RevisionSchema,
  '+': 'reject',
})

export type QualityModelSchema = typeof QualityModelSchema.infer

export const CustomFormatSpecificationSchemaSchema = scope({
  FieldSchema: FieldSchema,
  CustomFormatSpecificationSchemaSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'implementation?': 'string | null',
    'implementationName?': 'string | null',
    'infoLink?': 'string | null',
    'negate?': 'boolean',
    'required?': 'boolean',
    'fields?': 'FieldSchema[] | null',
    'presets?': 'CustomFormatSpecificationSchemaSchema[] | null',
    '+': 'reject',
  },
}).export().CustomFormatSpecificationSchemaSchema

export type CustomFormatSpecificationSchemaSchema =
  typeof CustomFormatSpecificationSchemaSchema.infer

export const CustomFormatResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'includeCustomFormatWhenRenaming?': 'boolean | null',
  'specifications?': type(type(CustomFormatSpecificationSchemaSchema).array()).or('null'),
  '+': 'reject',
})

export type CustomFormatResourceSchema = typeof CustomFormatResourceSchema.infer

export const DownloadProtocolSchema = type("'unknown' | 'usenet' | 'torrent'")

export type DownloadProtocolSchema = typeof DownloadProtocolSchema.infer

export const BlocklistResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'artistId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'albumIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'sourceTitle?': 'string | null',
  'quality?': QualityModelSchema,
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'protocol?': DownloadProtocolSchema,
  'indexer?': 'string | null',
  'message?': 'string | null',
  'artist?': ArtistResourceSchema,
  '+': 'reject',
})

export type BlocklistResourceSchema = typeof BlocklistResourceSchema.infer

export const BlocklistResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(BlocklistResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type BlocklistResourcePagingResourceSchema =
  typeof BlocklistResourcePagingResourceSchema.infer

export const CertificateValidationTypeSchema = type(
  "'enabled' | 'disabledForLocalAddresses' | 'disabled'",
)

export type CertificateValidationTypeSchema = typeof CertificateValidationTypeSchema.infer

export const CommandTriggerSchema = type("'unspecified' | 'manual' | 'scheduled'")

export type CommandTriggerSchema = typeof CommandTriggerSchema.infer

export const CommandSchema = type({
  'sendUpdatesToClient?': 'boolean',
  'updateScheduledTask?': 'boolean',
  'completionMessage?': 'string | null',
  'requiresDiskAccess?': 'boolean',
  'isExclusive?': 'boolean',
  'isTypeExclusive?': 'boolean',
  'isLongRunning?': 'boolean',
  'name?': 'string | null',
  'lastExecutionTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'lastStartTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'trigger?': CommandTriggerSchema,
  'suppressMessages?': 'boolean',
  'clientUserAgent?': 'string | null',
  '+': 'reject',
})

export type CommandSchema = typeof CommandSchema.infer

export const CommandPrioritySchema = type("'normal' | 'high' | 'low'")

export type CommandPrioritySchema = typeof CommandPrioritySchema.infer

export const CommandStatusSchema = type(
  "'queued' | 'started' | 'completed' | 'failed' | 'aborted' | 'cancelled' | 'orphaned'",
)

export type CommandStatusSchema = typeof CommandStatusSchema.infer

export const CommandResultSchema = type("'unknown' | 'successful' | 'unsuccessful'")

export type CommandResultSchema = typeof CommandResultSchema.infer

export const CommandResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'commandName?': 'string | null',
  'message?': 'string | null',
  'body?': CommandSchema,
  'priority?': CommandPrioritySchema,
  'status?': CommandStatusSchema,
  'result?': CommandResultSchema,
  'queued?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'started?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'ended?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'duration?': 'string | null',
  'exception?': 'string | null',
  'trigger?': CommandTriggerSchema,
  'clientUserAgent?': 'string | null',
  'stateChangeTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'sendUpdatesToClient?': 'boolean',
  'updateScheduledTask?': 'boolean',
  'lastExecutionTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  '+': 'reject',
})

export type CommandResourceSchema = typeof CommandResourceSchema.infer

export const CustomFilterResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': 'string | null',
  'label?': 'string | null',
  'filters?': type(type(type({ '[string]': 'unknown' })).array()).or('null'),
  '+': 'reject',
})

export type CustomFilterResourceSchema = typeof CustomFilterResourceSchema.infer

export const CustomFormatBulkResourceSchema = type({
  'ids?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'includeCustomFormatWhenRenaming?': 'boolean | null',
  '+': 'reject',
})

export type CustomFormatBulkResourceSchema = typeof CustomFormatBulkResourceSchema.infer

export const DatabaseTypeSchema = type("'sqLite' | 'postgreSQL'")

export type DatabaseTypeSchema = typeof DatabaseTypeSchema.infer

export const DelayProfileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'enableUsenet?': 'boolean',
  'enableTorrent?': 'boolean',
  'preferredProtocol?': DownloadProtocolSchema,
  'usenetDelay?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'torrentDelay?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bypassIfHighestQuality?': 'boolean',
  'bypassIfAboveCustomFormatScore?': 'boolean',
  'minimumCustomFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tags?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  '+': 'reject',
})

export type DelayProfileResourceSchema = typeof DelayProfileResourceSchema.infer

export const DiskSpaceResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'path?': 'string | null',
  'label?': 'string | null',
  'freeSpace?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'totalSpace?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
})

export type DiskSpaceResourceSchema = typeof DiskSpaceResourceSchema.infer

export const DownloadClientBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'tags?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'applyTags?': ApplyTagsSchema,
  'enable?': 'boolean | null',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'removeCompletedDownloads?': 'boolean | null',
  'removeFailedDownloads?': 'boolean | null',
  '+': 'reject',
})

export type DownloadClientBulkResourceSchema = typeof DownloadClientBulkResourceSchema.infer

export const DownloadClientConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'downloadClientWorkingFolders?': 'string | null',
  'enableCompletedDownloadHandling?': 'boolean',
  'autoRedownloadFailed?': 'boolean',
  'autoRedownloadFailedFromInteractiveSearch?': 'boolean',
  '+': 'reject',
})

export type DownloadClientConfigResourceSchema = typeof DownloadClientConfigResourceSchema.infer

export const ProviderMessageTypeSchema = type("'info' | 'warning' | 'error'")

export type ProviderMessageTypeSchema = typeof ProviderMessageTypeSchema.infer

export const ProviderMessageSchema = type({
  'message?': 'string | null',
  'type?': ProviderMessageTypeSchema,
  '+': 'reject',
})

export type ProviderMessageSchema = typeof ProviderMessageSchema.infer

export const DownloadClientResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  DownloadProtocolSchema: DownloadProtocolSchema,
  DownloadClientResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'fields?': 'FieldSchema[] | null',
    'implementationName?': 'string | null',
    'implementation?': 'string | null',
    'configContract?': 'string | null',
    'infoLink?': 'string | null',
    'message?': 'ProviderMessageSchema',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'presets?': 'DownloadClientResourceSchema[] | null',
    'enable?': 'boolean',
    'protocol?': 'DownloadProtocolSchema',
    'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'removeCompletedDownloads?': 'boolean',
    'removeFailedDownloads?': 'boolean',
    '+': 'reject',
  },
}).export().DownloadClientResourceSchema

export type DownloadClientResourceSchema = typeof DownloadClientResourceSchema.infer

export const EntityHistoryEventTypeSchema = type(
  "'unknown' | 'grabbed' | 'artistFolderImported' | 'trackFileImported' | 'downloadFailed' | 'trackFileDeleted' | 'trackFileRenamed' | 'albumImportIncomplete' | 'downloadImported' | 'trackFileRetagged' | 'downloadIgnored'",
)

export type EntityHistoryEventTypeSchema = typeof EntityHistoryEventTypeSchema.infer

export const FileDateTypeSchema = type("'none' | 'albumReleaseDate'")

export type FileDateTypeSchema = typeof FileDateTypeSchema.infer

export const HealthCheckResultSchema = type("'ok' | 'notice' | 'warning' | 'error'")

export type HealthCheckResultSchema = typeof HealthCheckResultSchema.infer

export const HealthResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'source?': 'string | null',
  'type?': HealthCheckResultSchema,
  'message?': 'string | null',
  'wikiUrl?': 'string | null',
  '+': 'reject',
})

export type HealthResourceSchema = typeof HealthResourceSchema.infer

export const MediaInfoResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'audioChannels?': 'number',
  'audioBitRate?': 'string | null',
  'audioCodec?': 'string | null',
  'audioBits?': 'string | null',
  'audioSampleRate?': 'string | null',
  '+': 'reject',
})

export type MediaInfoResourceSchema = typeof MediaInfoResourceSchema.infer

export const IsoCountrySchema = type({
  'twoLetterCode?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type IsoCountrySchema = typeof IsoCountrySchema.infer

export const MediaInfoModelSchema = type({
  'audioFormat?': 'string | null',
  'audioBitrate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'audioChannels?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'audioBits?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'audioSampleRate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type MediaInfoModelSchema = typeof MediaInfoModelSchema.infer

export const ParsedTrackInfoSchema = type({
  'title?': 'string | null',
  'cleanTitle?': 'string | null',
  'artistTitle?': 'string | null',
  'albumTitle?': 'string | null',
  'artistTitleInfo?': ArtistTitleInfoSchema,
  'artistMBId?': 'string | null',
  'albumMBId?': 'string | null',
  'releaseMBId?': 'string | null',
  'recordingMBId?': 'string | null',
  'trackMBId?': 'string | null',
  'discNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'discCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'country?': IsoCountrySchema,
  'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'label?': 'string | null',
  'catalogNumber?': 'string | null',
  'disambiguation?': 'string | null',
  'duration?': 'string',
  'quality?': QualityModelSchema,
  'mediaInfo?': MediaInfoModelSchema,
  'trackNumbers?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'releaseGroup?': 'string | null',
  'releaseHash?': 'string | null',
  '+': 'reject',
})

export type ParsedTrackInfoSchema = typeof ParsedTrackInfoSchema.infer

export const TrackFileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'artistId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'albumId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'path?': 'string | null',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'dateAdded?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'sceneName?': 'string | null',
  'releaseGroup?': 'string | null',
  'quality?': QualityModelSchema,
  'qualityWeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'customFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'indexerFlags?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'mediaInfo?': MediaInfoResourceSchema,
  'qualityCutoffNotMet?': 'boolean',
  'audioTags?': ParsedTrackInfoSchema,
  '+': 'reject',
})

export type TrackFileResourceSchema = typeof TrackFileResourceSchema.infer

export const TrackResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'artistId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'foreignTrackId?': 'string | null',
  'foreignRecordingId?': 'string | null',
  'trackFileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'albumId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'explicit?': 'boolean',
  'absoluteTrackNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'trackNumber?': 'string | null',
  'title?': 'string | null',
  'duration?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'trackFile?': TrackFileResourceSchema,
  'mediumNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hasFile?': 'boolean',
  'artist?': ArtistResourceSchema,
  'ratings?': RatingsSchema,
  '+': 'reject',
})

export type TrackResourceSchema = typeof TrackResourceSchema.infer

export const HistoryResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'albumId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'artistId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'trackId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sourceTitle?': 'string | null',
  'quality?': QualityModelSchema,
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'customFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'qualityCutoffNotMet?': 'boolean',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'downloadId?': 'string | null',
  'eventType?': EntityHistoryEventTypeSchema,
  'data?': type(type({ '[string]': 'string | null' })).or('null'),
  'album?': AlbumResourceSchema,
  'artist?': ArtistResourceSchema,
  'track?': TrackResourceSchema,
  '+': 'reject',
})

export type HistoryResourceSchema = typeof HistoryResourceSchema.infer

export const HistoryResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(HistoryResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type HistoryResourcePagingResourceSchema = typeof HistoryResourcePagingResourceSchema.infer

export const UpdateMechanismSchema = type("'builtIn' | 'script' | 'external' | 'apt' | 'docker'")

export type UpdateMechanismSchema = typeof UpdateMechanismSchema.infer

export const ProxyTypeSchema = type("'http' | 'socks4' | 'socks5'")

export type ProxyTypeSchema = typeof ProxyTypeSchema.infer

export const HostConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'bindAddress?': 'string | null',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sslPort?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'enableSsl?': 'boolean',
  'launchBrowser?': 'boolean',
  'authenticationMethod?': AuthenticationTypeSchema,
  'authenticationRequired?': AuthenticationRequiredTypeSchema,
  'analyticsEnabled?': 'boolean',
  'username?': 'string | null',
  'password?': 'string | null',
  'passwordConfirmation?': 'string | null',
  'logLevel?': 'string | null',
  'logSizeLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'consoleLogLevel?': 'string | null',
  'branch?': 'string | null',
  'apiKey?': 'string | null',
  'sslCertPath?': 'string | null',
  'sslCertPassword?': 'string | null',
  'urlBase?': 'string | null',
  'instanceName?': 'string | null',
  'applicationUrl?': 'string | null',
  'updateAutomatically?': 'boolean',
  'updateMechanism?': UpdateMechanismSchema,
  'updateScriptPath?': 'string | null',
  'proxyEnabled?': 'boolean',
  'proxyType?': ProxyTypeSchema,
  'proxyHostname?': 'string | null',
  'proxyPort?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'proxyUsername?': 'string | null',
  'proxyPassword?': 'string | null',
  'proxyBypassFilter?': 'string | null',
  'proxyBypassLocalAddresses?': 'boolean',
  'certificateValidation?': CertificateValidationTypeSchema,
  'backupFolder?': 'string | null',
  'backupInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'backupRetention?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'trustCgnatIpAddresses?': 'boolean',
  '+': 'reject',
})

export type HostConfigResourceSchema = typeof HostConfigResourceSchema.infer

export const ImportListBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'tags?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'applyTags?': ApplyTagsSchema,
  'enableAutomaticAdd?': 'boolean | null',
  'rootFolderPath?': 'string | null',
  'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type ImportListBulkResourceSchema = typeof ImportListBulkResourceSchema.infer

export const ImportListExclusionResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'foreignId?': 'string | null',
  'artistName?': 'string | null',
  '+': 'reject',
})

export type ImportListExclusionResourceSchema = typeof ImportListExclusionResourceSchema.infer

export const ImportListMonitorTypeSchema = type("'none' | 'specificAlbum' | 'entireArtist'")

export type ImportListMonitorTypeSchema = typeof ImportListMonitorTypeSchema.infer

export const ImportListTypeSchema = type("'program' | 'spotify' | 'lastFm' | 'other' | 'advanced'")

export type ImportListTypeSchema = typeof ImportListTypeSchema.infer

export const ImportListResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  ImportListMonitorTypeSchema: ImportListMonitorTypeSchema,
  NewItemMonitorTypesSchema: NewItemMonitorTypesSchema,
  ImportListTypeSchema: ImportListTypeSchema,
  ImportListResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'fields?': 'FieldSchema[] | null',
    'implementationName?': 'string | null',
    'implementation?': 'string | null',
    'configContract?': 'string | null',
    'infoLink?': 'string | null',
    'message?': 'ProviderMessageSchema',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'presets?': 'ImportListResourceSchema[] | null',
    'enableAutomaticAdd?': 'boolean',
    'shouldMonitor?': 'ImportListMonitorTypeSchema',
    'shouldMonitorExisting?': 'boolean',
    'shouldSearch?': 'boolean',
    'rootFolderPath?': 'string | null',
    'monitorNewItems?': 'NewItemMonitorTypesSchema',
    'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'listType?': 'ImportListTypeSchema',
    'listOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'minRefreshInterval?': 'string',
    '+': 'reject',
  },
}).export().ImportListResourceSchema

export type ImportListResourceSchema = typeof ImportListResourceSchema.infer

export const IndexerBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'tags?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  'applyTags?': ApplyTagsSchema,
  'enableRss?': 'boolean | null',
  'enableAutomaticSearch?': 'boolean | null',
  'enableInteractiveSearch?': 'boolean | null',
  'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
})

export type IndexerBulkResourceSchema = typeof IndexerBulkResourceSchema.infer

export const IndexerConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minimumAge?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maximumSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'retention?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rssSyncInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type IndexerConfigResourceSchema = typeof IndexerConfigResourceSchema.infer

export const IndexerFlagResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'nameLower?': 'string | null',
  '+': 'reject',
})

export type IndexerFlagResourceSchema = typeof IndexerFlagResourceSchema.infer

export const IndexerResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  DownloadProtocolSchema: DownloadProtocolSchema,
  IndexerResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'fields?': 'FieldSchema[] | null',
    'implementationName?': 'string | null',
    'implementation?': 'string | null',
    'configContract?': 'string | null',
    'infoLink?': 'string | null',
    'message?': 'ProviderMessageSchema',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'presets?': 'IndexerResourceSchema[] | null',
    'enableRss?': 'boolean',
    'enableAutomaticSearch?': 'boolean',
    'enableInteractiveSearch?': 'boolean',
    'supportsRss?': 'boolean',
    'supportsSearch?': 'boolean',
    'protocol?': 'DownloadProtocolSchema',
    'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'downloadClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
}).export().IndexerResourceSchema

export type IndexerResourceSchema = typeof IndexerResourceSchema.infer

export const LanguageResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'nameLower?': 'string | null',
  '+': 'reject',
})

export type LanguageResourceSchema = typeof LanguageResourceSchema.infer

export const LocalizationResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'strings?': type(type({ '[string]': 'string | null' })).or('null'),
  '+': 'reject',
})

export type LocalizationResourceSchema = typeof LocalizationResourceSchema.infer

export const LogFileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filename?': 'string | null',
  'lastWriteTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'contentsUrl?': 'string | null',
  'downloadUrl?': 'string | null',
  '+': 'reject',
})

export type LogFileResourceSchema = typeof LogFileResourceSchema.infer

export const LogResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'exception?': 'string | null',
  'exceptionType?': 'string | null',
  'level?': 'string | null',
  'logger?': 'string | null',
  'message?': 'string | null',
  'method?': 'string | null',
  '+': 'reject',
})

export type LogResourceSchema = typeof LogResourceSchema.infer

export const LogResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(LogResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type LogResourcePagingResourceSchema = typeof LogResourcePagingResourceSchema.infer

export const RejectionTypeSchema = type("'permanent' | 'temporary'")

export type RejectionTypeSchema = typeof RejectionTypeSchema.infer

export const RejectionSchema = type({
  'reason?': 'string | null',
  'type?': RejectionTypeSchema,
  '+': 'reject',
})

export type RejectionSchema = typeof RejectionSchema.infer

export const ManualImportResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'path?': 'string | null',
  'name?': 'string | null',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'artist?': ArtistResourceSchema,
  'album?': AlbumResourceSchema,
  'albumReleaseId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tracks?': type(type(TrackResourceSchema).array()).or('null'),
  'quality?': QualityModelSchema,
  'releaseGroup?': 'string | null',
  'qualityWeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'downloadId?': 'string | null',
  'indexerFlags?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rejections?': type(type(RejectionSchema).array()).or('null'),
  'audioTags?': ParsedTrackInfoSchema,
  'additionalFile?': 'boolean',
  'replaceExistingFiles?': 'boolean',
  'disableReleaseSwitching?': 'boolean',
  '+': 'reject',
})

export type ManualImportResourceSchema = typeof ManualImportResourceSchema.infer

export const ManualImportUpdateResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'path?': 'string | null',
  'name?': 'string | null',
  'artistId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'albumId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'albumReleaseId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'tracks?': type(type(TrackResourceSchema).array()).or('null'),
  'trackIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'quality?': QualityModelSchema,
  'releaseGroup?': 'string | null',
  'indexerFlags?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'downloadId?': 'string | null',
  'additionalFile?': 'boolean',
  'replaceExistingFiles?': 'boolean',
  'disableReleaseSwitching?': 'boolean',
  'rejections?': type(type(RejectionSchema).array()).or('null'),
  '+': 'reject',
})

export type ManualImportUpdateResourceSchema = typeof ManualImportUpdateResourceSchema.infer

export const ProperDownloadTypesSchema = type("'preferAndUpgrade' | 'doNotUpgrade' | 'doNotPrefer'")

export type ProperDownloadTypesSchema = typeof ProperDownloadTypesSchema.infer

export const RescanAfterRefreshTypeSchema = type("'always' | 'afterManual' | 'never'")

export type RescanAfterRefreshTypeSchema = typeof RescanAfterRefreshTypeSchema.infer

export const MediaManagementConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'autoUnmonitorPreviouslyDownloadedTracks?': 'boolean',
  'recycleBin?': 'string | null',
  'recycleBinCleanupDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'downloadPropersAndRepacks?': ProperDownloadTypesSchema,
  'createEmptyArtistFolders?': 'boolean',
  'deleteEmptyFolders?': 'boolean',
  'fileDate?': FileDateTypeSchema,
  'watchLibraryForChanges?': 'boolean',
  'rescanAfterRefresh?': RescanAfterRefreshTypeSchema,
  'allowFingerprinting?': AllowFingerprintingSchema,
  'setPermissionsLinux?': 'boolean',
  'chmodFolder?': 'string | null',
  'chownGroup?': 'string | null',
  'skipFreeSpaceCheckWhenImporting?': 'boolean',
  'minimumFreeSpaceWhenImporting?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'copyUsingHardlinks?': 'boolean',
  'enableMediaInfo?': 'boolean',
  'useScriptImport?': 'boolean',
  'scriptImportPath?': 'string | null',
  'importExtraFiles?': 'boolean',
  'extraFileExtensions?': 'string | null',
  '+': 'reject',
})

export type MediaManagementConfigResourceSchema = typeof MediaManagementConfigResourceSchema.infer

export const PrimaryAlbumTypeSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type PrimaryAlbumTypeSchema = typeof PrimaryAlbumTypeSchema.infer

export const ProfilePrimaryAlbumTypeItemResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'albumType?': PrimaryAlbumTypeSchema,
  'allowed?': 'boolean',
  '+': 'reject',
})

export type ProfilePrimaryAlbumTypeItemResourceSchema =
  typeof ProfilePrimaryAlbumTypeItemResourceSchema.infer

export const SecondaryAlbumTypeSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type SecondaryAlbumTypeSchema = typeof SecondaryAlbumTypeSchema.infer

export const ProfileSecondaryAlbumTypeItemResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'albumType?': SecondaryAlbumTypeSchema,
  'allowed?': 'boolean',
  '+': 'reject',
})

export type ProfileSecondaryAlbumTypeItemResourceSchema =
  typeof ProfileSecondaryAlbumTypeItemResourceSchema.infer

export const ReleaseStatusSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type ReleaseStatusSchema = typeof ReleaseStatusSchema.infer

export const ProfileReleaseStatusItemResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'releaseStatus?': ReleaseStatusSchema,
  'allowed?': 'boolean',
  '+': 'reject',
})

export type ProfileReleaseStatusItemResourceSchema =
  typeof ProfileReleaseStatusItemResourceSchema.infer

export const MetadataProfileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'primaryAlbumTypes?': type(type(ProfilePrimaryAlbumTypeItemResourceSchema).array()).or('null'),
  'secondaryAlbumTypes?': type(type(ProfileSecondaryAlbumTypeItemResourceSchema).array()).or(
    'null',
  ),
  'releaseStatuses?': type(type(ProfileReleaseStatusItemResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type MetadataProfileResourceSchema = typeof MetadataProfileResourceSchema.infer

export const WriteAudioTagsTypeSchema = type("'no' | 'newFiles' | 'allFiles' | 'sync'")

export type WriteAudioTagsTypeSchema = typeof WriteAudioTagsTypeSchema.infer

export const MetadataProviderConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'metadataSource?': 'string | null',
  'writeAudioTags?': WriteAudioTagsTypeSchema,
  'scrubAudioTags?': 'boolean',
  'embedCoverArt?': 'boolean',
  '+': 'reject',
})

export type MetadataProviderConfigResourceSchema = typeof MetadataProviderConfigResourceSchema.infer

export const MetadataResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  MetadataResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'fields?': 'FieldSchema[] | null',
    'implementationName?': 'string | null',
    'implementation?': 'string | null',
    'configContract?': 'string | null',
    'infoLink?': 'string | null',
    'message?': 'ProviderMessageSchema',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'presets?': 'MetadataResourceSchema[] | null',
    'enable?': 'boolean',
    '+': 'reject',
  },
}).export().MetadataResourceSchema

export type MetadataResourceSchema = typeof MetadataResourceSchema.infer

export const NamingConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'renameTracks?': 'boolean',
  'replaceIllegalCharacters?': 'boolean',
  'colonReplacementFormat?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'standardTrackFormat?': 'string | null',
  'multiDiscTrackFormat?': 'string | null',
  'artistFolderFormat?': 'string | null',
  'includeArtistName?': 'boolean',
  'includeAlbumTitle?': 'boolean',
  'includeQuality?': 'boolean',
  'replaceSpaces?': 'boolean',
  'separator?': 'string | null',
  'numberStyle?': 'string | null',
  '+': 'reject',
})

export type NamingConfigResourceSchema = typeof NamingConfigResourceSchema.infer

export const NotificationResourceSchema = scope({
  FieldSchema: FieldSchema,
  ProviderMessageSchema: ProviderMessageSchema,
  NotificationResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'fields?': 'FieldSchema[] | null',
    'implementationName?': 'string | null',
    'implementation?': 'string | null',
    'configContract?': 'string | null',
    'infoLink?': 'string | null',
    'message?': 'ProviderMessageSchema',
    'tags?': [
      [
        ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
        ':',
        (data: unknown[], ctx) => new Set(data).size === data.length,
      ],
      '|',
      'null',
    ],
    'presets?': 'NotificationResourceSchema[] | null',
    'link?': 'string | null',
    'onGrab?': 'boolean',
    'onReleaseImport?': 'boolean',
    'onUpgrade?': 'boolean',
    'onRename?': 'boolean',
    'onArtistAdd?': 'boolean',
    'onArtistDelete?': 'boolean',
    'onAlbumDelete?': 'boolean',
    'onHealthIssue?': 'boolean',
    'onHealthRestored?': 'boolean',
    'onDownloadFailure?': 'boolean',
    'onImportFailure?': 'boolean',
    'onTrackRetag?': 'boolean',
    'onApplicationUpdate?': 'boolean',
    'supportsOnGrab?': 'boolean',
    'supportsOnReleaseImport?': 'boolean',
    'supportsOnUpgrade?': 'boolean',
    'supportsOnRename?': 'boolean',
    'supportsOnArtistAdd?': 'boolean',
    'supportsOnArtistDelete?': 'boolean',
    'supportsOnAlbumDelete?': 'boolean',
    'supportsOnHealthIssue?': 'boolean',
    'supportsOnHealthRestored?': 'boolean',
    'includeHealthWarnings?': 'boolean',
    'supportsOnDownloadFailure?': 'boolean',
    'supportsOnImportFailure?': 'boolean',
    'supportsOnTrackRetag?': 'boolean',
    'supportsOnApplicationUpdate?': 'boolean',
    'testCommand?': 'string | null',
    '+': 'reject',
  },
}).export().NotificationResourceSchema

export type NotificationResourceSchema = typeof NotificationResourceSchema.infer

export const ParsedAlbumInfoSchema = type({
  'releaseTitle?': 'string | null',
  'albumTitle?': 'string | null',
  'artistName?': 'string | null',
  'albumType?': 'string | null',
  'artistTitleInfo?': ArtistTitleInfoSchema,
  'quality?': QualityModelSchema,
  'releaseDate?': 'string | null',
  'discography?': 'boolean',
  'discographyStart?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'discographyEnd?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'releaseGroup?': 'string | null',
  'releaseHash?': 'string | null',
  'releaseVersion?': 'string | null',
  '+': 'reject',
})

export type ParsedAlbumInfoSchema = typeof ParsedAlbumInfoSchema.infer

export const ParseResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'title?': 'string | null',
  'parsedAlbumInfo?': ParsedAlbumInfoSchema,
  'artist?': ArtistResourceSchema,
  'albums?': type(type(AlbumResourceSchema).array()).or('null'),
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'customFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ParseResourceSchema = typeof ParseResourceSchema.infer

export const PingResourceSchema = type({ 'status?': 'string | null', '+': 'reject' })

export type PingResourceSchema = typeof PingResourceSchema.infer

export const ProfileFormatItemResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'format?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'score?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ProfileFormatItemResourceSchema = typeof ProfileFormatItemResourceSchema.infer

export const QualityDefinitionResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'quality?': QualitySchema,
  'title?': 'string | null',
  'weight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minSize?': 'number | null',
  'maxSize?': 'number | null',
  'preferredSize?': 'number | null',
  '+': 'reject',
})

export type QualityDefinitionResourceSchema = typeof QualityDefinitionResourceSchema.infer

export const QualityProfileQualityItemResourceSchema = scope({
  QualitySchema: QualitySchema,
  QualityProfileQualityItemResourceSchema: {
    'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'name?': 'string | null',
    'quality?': 'QualitySchema',
    'items?': 'QualityProfileQualityItemResourceSchema[] | null',
    'allowed?': 'boolean',
    '+': 'reject',
  },
}).export().QualityProfileQualityItemResourceSchema

export type QualityProfileQualityItemResourceSchema =
  typeof QualityProfileQualityItemResourceSchema.infer

export const QualityProfileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'upgradeAllowed?': 'boolean',
  'cutoff?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'items?': type(type(QualityProfileQualityItemResourceSchema).array()).or('null'),
  'minFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'cutoffFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'formatItems?': type(type(ProfileFormatItemResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type QualityProfileResourceSchema = typeof QualityProfileResourceSchema.infer

export const QueueBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  '+': 'reject',
})

export type QueueBulkResourceSchema = typeof QueueBulkResourceSchema.infer

export const TrackedDownloadStatusSchema = type("'ok' | 'warning' | 'error'")

export type TrackedDownloadStatusSchema = typeof TrackedDownloadStatusSchema.infer

export const TrackedDownloadStateSchema = type(
  "'downloading' | 'downloadFailed' | 'downloadFailedPending' | 'importBlocked' | 'importPending' | 'importing' | 'importFailed' | 'imported' | 'ignored'",
)

export type TrackedDownloadStateSchema = typeof TrackedDownloadStateSchema.infer

export const TrackedDownloadStatusMessageSchema = type({
  'title?': 'string | null',
  'messages?': 'string[] | null',
  '+': 'reject',
})

export type TrackedDownloadStatusMessageSchema = typeof TrackedDownloadStatusMessageSchema.infer

export const QueueResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'artistId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'albumId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'artist?': ArtistResourceSchema,
  'album?': AlbumResourceSchema,
  'quality?': QualityModelSchema,
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'customFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'size?': 'number',
  'title?': 'string | null',
  'sizeleft?': 'number',
  'timeleft?': 'string | null',
  'estimatedCompletionTime?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'added?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'status?': 'string | null',
  'trackedDownloadStatus?': TrackedDownloadStatusSchema,
  'trackedDownloadState?': TrackedDownloadStateSchema,
  'statusMessages?': type(type(TrackedDownloadStatusMessageSchema).array()).or('null'),
  'errorMessage?': 'string | null',
  'downloadId?': 'string | null',
  'protocol?': DownloadProtocolSchema,
  'downloadClient?': 'string | null',
  'downloadClientHasPostImportCategory?': 'boolean',
  'indexer?': 'string | null',
  'outputPath?': 'string | null',
  'trackFileCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'trackHasFileCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'downloadForced?': 'boolean',
  '+': 'reject',
})

export type QueueResourceSchema = typeof QueueResourceSchema.infer

export const QueueResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(QueueResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type QueueResourcePagingResourceSchema = typeof QueueResourcePagingResourceSchema.infer

export const QueueStatusResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'totalCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'unknownCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'errors?': 'boolean',
  'warnings?': 'boolean',
  'unknownErrors?': 'boolean',
  'unknownWarnings?': 'boolean',
  '+': 'reject',
})

export type QueueStatusResourceSchema = typeof QueueStatusResourceSchema.infer

export const ReleaseProfileResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'enabled?': 'boolean',
  'required?': 'string[] | null',
  'ignored?': 'string[] | null',
  'indexerId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tags?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  '+': 'reject',
})

export type ReleaseProfileResourceSchema = typeof ReleaseProfileResourceSchema.infer

export const ReleaseResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'guid?': 'string | null',
  'quality?': QualityModelSchema,
  'qualityWeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'age?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'ageHours?': 'number',
  'ageMinutes?': 'number',
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'indexerId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'indexer?': 'string | null',
  'releaseGroup?': 'string | null',
  'subGroup?': 'string | null',
  'releaseHash?': 'string | null',
  'title?': 'string | null',
  'discography?': 'boolean',
  'sceneSource?': 'boolean',
  'airDate?': 'string | null',
  'artistName?': 'string | null',
  'albumTitle?': 'string | null',
  'approved?': 'boolean',
  'temporarilyRejected?': 'boolean',
  'rejected?': 'boolean',
  'rejections?': 'string[] | null',
  'publishDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'commentUrl?': 'string | null',
  'downloadUrl?': 'string | null',
  'infoUrl?': 'string | null',
  'downloadAllowed?': 'boolean',
  'releaseWeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
  'customFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'magnetUrl?': 'string | null',
  'infoHash?': 'string | null',
  'seeders?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'leechers?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'protocol?': DownloadProtocolSchema,
  'indexerFlags?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'artistId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'albumId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'downloadClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'downloadClient?': 'string | null',
  '+': 'reject',
})

export type ReleaseResourceSchema = typeof ReleaseResourceSchema.infer

export const RemotePathMappingResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'host?': 'string | null',
  'remotePath?': 'string | null',
  'localPath?': 'string | null',
  '+': 'reject',
})

export type RemotePathMappingResourceSchema = typeof RemotePathMappingResourceSchema.infer

export const RenameTrackResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'artistId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'albumId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'trackNumbers?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'trackFileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'existingPath?': 'string | null',
  'newPath?': 'string | null',
  '+': 'reject',
})

export type RenameTrackResourceSchema = typeof RenameTrackResourceSchema.infer

export const TagDifferenceSchema = type({
  'field?': 'string | null',
  'oldValue?': 'string | null',
  'newValue?': 'string | null',
  '+': 'reject',
})

export type TagDifferenceSchema = typeof TagDifferenceSchema.infer

export const RetagTrackResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'artistId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'albumId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'trackNumbers?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'trackFileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'path?': 'string | null',
  'changes?': type(type(TagDifferenceSchema).array()).or('null'),
  '+': 'reject',
})

export type RetagTrackResourceSchema = typeof RetagTrackResourceSchema.infer

export const RootFolderResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'path?': 'string | null',
  'defaultMetadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'defaultQualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'defaultMonitorOption?': MonitorTypesSchema,
  'defaultNewItemMonitorOption?': NewItemMonitorTypesSchema,
  'defaultTags?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'accessible?': 'boolean',
  'freeSpace?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'totalSpace?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  '+': 'reject',
})

export type RootFolderResourceSchema = typeof RootFolderResourceSchema.infer

export const RuntimeModeSchema = type("'console' | 'service' | 'tray'")

export type RuntimeModeSchema = typeof RuntimeModeSchema.infer

export const SearchResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'foreignId?': 'string | null',
  'artist?': ArtistResourceSchema,
  'album?': AlbumResourceSchema,
  '+': 'reject',
})

export type SearchResourceSchema = typeof SearchResourceSchema.infer

export const SystemResourceSchema = type({
  'appName?': 'string | null',
  'instanceName?': 'string | null',
  'version?': 'string | null',
  'buildTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'isDebug?': 'boolean',
  'isProduction?': 'boolean',
  'isAdmin?': 'boolean',
  'isUserInteractive?': 'boolean',
  'startupPath?': 'string | null',
  'appData?': 'string | null',
  'osName?': 'string | null',
  'osVersion?': 'string | null',
  'isNetCore?': 'boolean',
  'isLinux?': 'boolean',
  'isOsx?': 'boolean',
  'isWindows?': 'boolean',
  'isDocker?': 'boolean',
  'mode?': RuntimeModeSchema,
  'branch?': 'string | null',
  'databaseType?': DatabaseTypeSchema,
  'databaseVersion?': 'string | null',
  'authentication?': AuthenticationTypeSchema,
  'migrationVersion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'urlBase?': 'string | null',
  'runtimeVersion?': 'string | null',
  'runtimeName?': 'string | null',
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'packageVersion?': 'string | null',
  'packageAuthor?': 'string | null',
  'packageUpdateMechanism?': UpdateMechanismSchema,
  'packageUpdateMechanismMessage?': 'string | null',
  '+': 'reject',
})

export type SystemResourceSchema = typeof SystemResourceSchema.infer

export const TagDetailsResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'label?': 'string | null',
  'delayProfileIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'importListIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'notificationIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'restrictionIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'indexerIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'downloadClientIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'autoTagIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'artistIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  '+': 'reject',
})

export type TagDetailsResourceSchema = typeof TagDetailsResourceSchema.infer

export const TagResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'label?': 'string | null',
  '+': 'reject',
})

export type TagResourceSchema = typeof TagResourceSchema.infer

export const TaskResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'taskName?': 'string | null',
  'interval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'lastExecution?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastStartTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'nextExecution?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'lastDuration?': 'string',
  '+': 'reject',
})

export type TaskResourceSchema = typeof TaskResourceSchema.infer

export const TrackFileListResourceSchema = type({
  'trackFileIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'quality?': QualityModelSchema,
  'sceneName?': 'string | null',
  'releaseGroup?': 'string | null',
  '+': 'reject',
})

export type TrackFileListResourceSchema = typeof TrackFileListResourceSchema.infer

export const UiConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'firstDayOfWeek?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'calendarWeekColumnHeader?': 'string | null',
  'shortDateFormat?': 'string | null',
  'longDateFormat?': 'string | null',
  'timeFormat?': 'string | null',
  'showRelativeDates?': 'boolean',
  'enableColorImpairedMode?': 'boolean',
  'uiLanguage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'expandAlbumByDefault?': 'boolean',
  'expandSingleByDefault?': 'boolean',
  'expandEPByDefault?': 'boolean',
  'expandBroadcastByDefault?': 'boolean',
  'expandOtherByDefault?': 'boolean',
  'theme?': 'string | null',
  '+': 'reject',
})

export type UiConfigResourceSchema = typeof UiConfigResourceSchema.infer

export const UpdateChangesSchema = type({
  'new?': 'string[] | null',
  'fixed?': 'string[] | null',
  '+': 'reject',
})

export type UpdateChangesSchema = typeof UpdateChangesSchema.infer

export const UpdateResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'version?': 'string | null',
  'branch?': 'string | null',
  'releaseDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'fileName?': 'string | null',
  'url?': 'string | null',
  'installed?': 'boolean',
  'installedOn?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'installable?': 'boolean',
  'latest?': 'boolean',
  'changes?': UpdateChangesSchema,
  'hash?': 'string | null',
  '+': 'reject',
})

export type UpdateResourceSchema = typeof UpdateResourceSchema.infer
