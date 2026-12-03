import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AlbumAddTypeSchema = type("'automatic' | 'manual'")

export type AlbumAddType = typeof AlbumAddTypeSchema.infer

export const AddAlbumOptionsSchema = type({
  'addType?': AlbumAddTypeSchema,
  'searchForNewAlbum?': 'boolean',
  '+': 'reject',
})

export type AddAlbumOptions = typeof AddAlbumOptionsSchema.infer

export const MonitorTypesSchema = type(
  "'all' | 'future' | 'missing' | 'existing' | 'latest' | 'first' | 'none' | 'unknown'",
)

export type MonitorTypes = typeof MonitorTypesSchema.infer

export const AddArtistOptionsSchema = type({
  'monitor?': MonitorTypesSchema,
  'albumsToMonitor?': 'string[] | null',
  'monitored?': 'boolean',
  'searchForMissingAlbums?': 'boolean',
  '+': 'reject',
})

export type AddArtistOptions = typeof AddArtistOptionsSchema.infer

export const MediumResourceSchema = type({
  'mediumNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mediumName?': 'string | null',
  'mediumFormat?': 'string | null',
  '+': 'reject',
})

export type MediumResource = typeof MediumResourceSchema.infer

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

export type AlbumReleaseResource = typeof AlbumReleaseResourceSchema.infer

export const RatingsSchema = type({
  'votes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'value?': 'number',
  '+': 'reject',
})

export type Ratings = typeof RatingsSchema.infer

export const ArtistStatusTypeSchema = type("'continuing' | 'ended' | 'deleted'")

export type ArtistStatusType = typeof ArtistStatusTypeSchema.infer

export const LinksSchema = type({
  'url?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type Links = typeof LinksSchema.infer

export const MediaCoverTypesSchema = type(
  "'unknown' | 'poster' | 'banner' | 'fanart' | 'screenshot' | 'headshot' | 'cover' | 'disc' | 'logo' | 'clearlogo'",
)

export type MediaCoverTypes = typeof MediaCoverTypesSchema.infer

export const MediaCoverSchema = type({
  'url?': 'string | null',
  'coverType?': MediaCoverTypesSchema,
  'extension?': 'string | null',
  'remoteUrl?': 'string | null',
  '+': 'reject',
})

export type MediaCover = typeof MediaCoverSchema.infer

export const MemberSchema = type({
  'name?': 'string | null',
  'instrument?': 'string | null',
  'images?': type(type(MediaCoverSchema).array()).or('null'),
  '+': 'reject',
})

export type Member = typeof MemberSchema.infer

export const NewItemMonitorTypesSchema = type("'all' | 'none' | 'new'")

export type NewItemMonitorTypes = typeof NewItemMonitorTypesSchema.infer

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

export type ArtistStatisticsResource = typeof ArtistStatisticsResourceSchema.infer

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

export type AlbumStatisticsResource = typeof AlbumStatisticsResourceSchema.infer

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

export type AlbumResource = typeof AlbumResourceSchema.infer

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

export type ArtistResource = typeof ArtistResourceSchema.infer

export const SortDirectionSchema = type("'default' | 'ascending' | 'descending'")

export type SortDirection = typeof SortDirectionSchema.infer

export const AlbumResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(AlbumResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type AlbumResourcePagingResource = typeof AlbumResourcePagingResourceSchema.infer

export const AlbumStudioArtistResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'monitored?': 'boolean | null',
  'albums?': type(type(AlbumResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type AlbumStudioArtistResource = typeof AlbumStudioArtistResourceSchema.infer

export const MonitoringOptionsSchema = type({
  'monitor?': MonitorTypesSchema,
  'albumsToMonitor?': 'string[] | null',
  'monitored?': 'boolean',
  '+': 'reject',
})

export type MonitoringOptions = typeof MonitoringOptionsSchema.infer

export const AlbumStudioResourceSchema = type({
  'artist?': type(type(AlbumStudioArtistResourceSchema).array()).or('null'),
  'monitoringOptions?': MonitoringOptionsSchema,
  'monitorNewItems?': NewItemMonitorTypesSchema,
  '+': 'reject',
})

export type AlbumStudioResource = typeof AlbumStudioResourceSchema.infer

export const AlbumsMonitoredResourceSchema = type({
  'albumIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'monitored?': 'boolean',
  '+': 'reject',
})

export type AlbumsMonitoredResource = typeof AlbumsMonitoredResourceSchema.infer

export const AllowFingerprintingSchema = type("'never' | 'newFiles' | 'allFiles'")

export type AllowFingerprinting = typeof AllowFingerprintingSchema.infer

export const ApplyTagsSchema = type("'add' | 'remove' | 'replace'")

export type ApplyTags = typeof ApplyTagsSchema.infer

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

export type ArtistEditorResource = typeof ArtistEditorResourceSchema.infer

export const ArtistTitleInfoSchema = type({
  'title?': 'string | null',
  'titleWithoutYear?': 'string | null',
  'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ArtistTitleInfo = typeof ArtistTitleInfoSchema.infer

export const AuthenticationRequiredTypeSchema = type("'enabled' | 'disabledForLocalAddresses'")

export type AuthenticationRequiredType = typeof AuthenticationRequiredTypeSchema.infer

export const AuthenticationTypeSchema = type("'none' | 'basic' | 'forms' | 'external'")

export type AuthenticationType = typeof AuthenticationTypeSchema.infer

export const SelectOptionSchema = type({
  'value?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hint?': 'string | null',
  '+': 'reject',
})

export type SelectOption = typeof SelectOptionSchema.infer

export const PrivacyLevelSchema = type("'normal' | 'password' | 'apiKey' | 'userName'")

export type PrivacyLevel = typeof PrivacyLevelSchema.infer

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

export type Field = typeof FieldSchema.infer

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

export type AutoTaggingSpecificationSchema = typeof AutoTaggingSpecificationSchemaSchema.infer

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

export type AutoTaggingResource = typeof AutoTaggingResourceSchema.infer

export const BackupTypeSchema = type("'scheduled' | 'manual' | 'update'")

export type BackupType = typeof BackupTypeSchema.infer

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

export type BackupResource = typeof BackupResourceSchema.infer

export const BlocklistBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  '+': 'reject',
})

export type BlocklistBulkResource = typeof BlocklistBulkResourceSchema.infer

export const QualitySchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type Quality = typeof QualitySchema.infer

export const RevisionSchema = type({
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'real?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isRepack?': 'boolean',
  '+': 'reject',
})

export type Revision = typeof RevisionSchema.infer

export const QualityModelSchema = type({
  'quality?': QualitySchema,
  'revision?': RevisionSchema,
  '+': 'reject',
})

export type QualityModel = typeof QualityModelSchema.infer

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

export type CustomFormatSpecificationSchema = typeof CustomFormatSpecificationSchemaSchema.infer

export const CustomFormatResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'includeCustomFormatWhenRenaming?': 'boolean | null',
  'specifications?': type(type(CustomFormatSpecificationSchemaSchema).array()).or('null'),
  '+': 'reject',
})

export type CustomFormatResource = typeof CustomFormatResourceSchema.infer

export const DownloadProtocolSchema = type("'unknown' | 'usenet' | 'torrent'")

export type DownloadProtocol = typeof DownloadProtocolSchema.infer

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

export type BlocklistResource = typeof BlocklistResourceSchema.infer

export const BlocklistResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(BlocklistResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type BlocklistResourcePagingResource = typeof BlocklistResourcePagingResourceSchema.infer

export const CertificateValidationTypeSchema = type(
  "'enabled' | 'disabledForLocalAddresses' | 'disabled'",
)

export type CertificateValidationType = typeof CertificateValidationTypeSchema.infer

export const CommandTriggerSchema = type("'unspecified' | 'manual' | 'scheduled'")

export type CommandTrigger = typeof CommandTriggerSchema.infer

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

export type Command = typeof CommandSchema.infer

export const CommandPrioritySchema = type("'normal' | 'high' | 'low'")

export type CommandPriority = typeof CommandPrioritySchema.infer

export const CommandStatusSchema = type(
  "'queued' | 'started' | 'completed' | 'failed' | 'aborted' | 'cancelled' | 'orphaned'",
)

export type CommandStatus = typeof CommandStatusSchema.infer

export const CommandResultSchema = type("'unknown' | 'successful' | 'unsuccessful'")

export type CommandResult = typeof CommandResultSchema.infer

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

export type CommandResource = typeof CommandResourceSchema.infer

export const CustomFilterResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': 'string | null',
  'label?': 'string | null',
  'filters?': type(type(type({ '[string]': 'unknown' })).array()).or('null'),
  '+': 'reject',
})

export type CustomFilterResource = typeof CustomFilterResourceSchema.infer

export const CustomFormatBulkResourceSchema = type({
  'ids?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'includeCustomFormatWhenRenaming?': 'boolean | null',
  '+': 'reject',
})

export type CustomFormatBulkResource = typeof CustomFormatBulkResourceSchema.infer

export const DatabaseTypeSchema = type("'sqLite' | 'postgreSQL'")

export type DatabaseType = typeof DatabaseTypeSchema.infer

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

export type DelayProfileResource = typeof DelayProfileResourceSchema.infer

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

export type DiskSpaceResource = typeof DiskSpaceResourceSchema.infer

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

export type DownloadClientBulkResource = typeof DownloadClientBulkResourceSchema.infer

export const DownloadClientConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'downloadClientWorkingFolders?': 'string | null',
  'enableCompletedDownloadHandling?': 'boolean',
  'autoRedownloadFailed?': 'boolean',
  'autoRedownloadFailedFromInteractiveSearch?': 'boolean',
  '+': 'reject',
})

export type DownloadClientConfigResource = typeof DownloadClientConfigResourceSchema.infer

export const ProviderMessageTypeSchema = type("'info' | 'warning' | 'error'")

export type ProviderMessageType = typeof ProviderMessageTypeSchema.infer

export const ProviderMessageSchema = type({
  'message?': 'string | null',
  'type?': ProviderMessageTypeSchema,
  '+': 'reject',
})

export type ProviderMessage = typeof ProviderMessageSchema.infer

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

export type DownloadClientResource = typeof DownloadClientResourceSchema.infer

export const EntityHistoryEventTypeSchema = type(
  "'unknown' | 'grabbed' | 'artistFolderImported' | 'trackFileImported' | 'downloadFailed' | 'trackFileDeleted' | 'trackFileRenamed' | 'albumImportIncomplete' | 'downloadImported' | 'trackFileRetagged' | 'downloadIgnored'",
)

export type EntityHistoryEventType = typeof EntityHistoryEventTypeSchema.infer

export const FileDateTypeSchema = type("'none' | 'albumReleaseDate'")

export type FileDateType = typeof FileDateTypeSchema.infer

export const HealthCheckResultSchema = type("'ok' | 'notice' | 'warning' | 'error'")

export type HealthCheckResult = typeof HealthCheckResultSchema.infer

export const HealthResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'source?': 'string | null',
  'type?': HealthCheckResultSchema,
  'message?': 'string | null',
  'wikiUrl?': 'string | null',
  '+': 'reject',
})

export type HealthResource = typeof HealthResourceSchema.infer

export const MediaInfoResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'audioChannels?': 'number',
  'audioBitRate?': 'string | null',
  'audioCodec?': 'string | null',
  'audioBits?': 'string | null',
  'audioSampleRate?': 'string | null',
  '+': 'reject',
})

export type MediaInfoResource = typeof MediaInfoResourceSchema.infer

export const IsoCountrySchema = type({
  'twoLetterCode?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
})

export type IsoCountry = typeof IsoCountrySchema.infer

export const MediaInfoModelSchema = type({
  'audioFormat?': 'string | null',
  'audioBitrate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'audioChannels?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'audioBits?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'audioSampleRate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type MediaInfoModel = typeof MediaInfoModelSchema.infer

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

export type ParsedTrackInfo = typeof ParsedTrackInfoSchema.infer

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

export type TrackFileResource = typeof TrackFileResourceSchema.infer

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

export type TrackResource = typeof TrackResourceSchema.infer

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

export type HistoryResource = typeof HistoryResourceSchema.infer

export const HistoryResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(HistoryResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type HistoryResourcePagingResource = typeof HistoryResourcePagingResourceSchema.infer

export const UpdateMechanismSchema = type("'builtIn' | 'script' | 'external' | 'apt' | 'docker'")

export type UpdateMechanism = typeof UpdateMechanismSchema.infer

export const ProxyTypeSchema = type("'http' | 'socks4' | 'socks5'")

export type ProxyType = typeof ProxyTypeSchema.infer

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

export type HostConfigResource = typeof HostConfigResourceSchema.infer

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

export type ImportListBulkResource = typeof ImportListBulkResourceSchema.infer

export const ImportListExclusionResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'foreignId?': 'string | null',
  'artistName?': 'string | null',
  '+': 'reject',
})

export type ImportListExclusionResource = typeof ImportListExclusionResourceSchema.infer

export const ImportListMonitorTypeSchema = type("'none' | 'specificAlbum' | 'entireArtist'")

export type ImportListMonitorType = typeof ImportListMonitorTypeSchema.infer

export const ImportListTypeSchema = type("'program' | 'spotify' | 'lastFm' | 'other' | 'advanced'")

export type ImportListType = typeof ImportListTypeSchema.infer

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

export type ImportListResource = typeof ImportListResourceSchema.infer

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

export type IndexerBulkResource = typeof IndexerBulkResourceSchema.infer

export const IndexerConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minimumAge?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maximumSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'retention?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rssSyncInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type IndexerConfigResource = typeof IndexerConfigResourceSchema.infer

export const IndexerFlagResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'nameLower?': 'string | null',
  '+': 'reject',
})

export type IndexerFlagResource = typeof IndexerFlagResourceSchema.infer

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

export type IndexerResource = typeof IndexerResourceSchema.infer

export const LanguageResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'nameLower?': 'string | null',
  '+': 'reject',
})

export type LanguageResource = typeof LanguageResourceSchema.infer

export const LocalizationResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'strings?': type(type({ '[string]': 'string | null' })).or('null'),
  '+': 'reject',
})

export type LocalizationResource = typeof LocalizationResourceSchema.infer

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

export type LogFileResource = typeof LogFileResourceSchema.infer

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

export type LogResource = typeof LogResourceSchema.infer

export const LogResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(LogResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type LogResourcePagingResource = typeof LogResourcePagingResourceSchema.infer

export const RejectionTypeSchema = type("'permanent' | 'temporary'")

export type RejectionType = typeof RejectionTypeSchema.infer

export const RejectionSchema = type({
  'reason?': 'string | null',
  'type?': RejectionTypeSchema,
  '+': 'reject',
})

export type Rejection = typeof RejectionSchema.infer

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

export type ManualImportResource = typeof ManualImportResourceSchema.infer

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

export type ManualImportUpdateResource = typeof ManualImportUpdateResourceSchema.infer

export const ProperDownloadTypesSchema = type("'preferAndUpgrade' | 'doNotUpgrade' | 'doNotPrefer'")

export type ProperDownloadTypes = typeof ProperDownloadTypesSchema.infer

export const RescanAfterRefreshTypeSchema = type("'always' | 'afterManual' | 'never'")

export type RescanAfterRefreshType = typeof RescanAfterRefreshTypeSchema.infer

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

export type MediaManagementConfigResource = typeof MediaManagementConfigResourceSchema.infer

export const PrimaryAlbumTypeSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type PrimaryAlbumType = typeof PrimaryAlbumTypeSchema.infer

export const ProfilePrimaryAlbumTypeItemResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'albumType?': PrimaryAlbumTypeSchema,
  'allowed?': 'boolean',
  '+': 'reject',
})

export type ProfilePrimaryAlbumTypeItemResource =
  typeof ProfilePrimaryAlbumTypeItemResourceSchema.infer

export const SecondaryAlbumTypeSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type SecondaryAlbumType = typeof SecondaryAlbumTypeSchema.infer

export const ProfileSecondaryAlbumTypeItemResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'albumType?': SecondaryAlbumTypeSchema,
  'allowed?': 'boolean',
  '+': 'reject',
})

export type ProfileSecondaryAlbumTypeItemResource =
  typeof ProfileSecondaryAlbumTypeItemResourceSchema.infer

export const ReleaseStatusSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
})

export type ReleaseStatus = typeof ReleaseStatusSchema.infer

export const ProfileReleaseStatusItemResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'releaseStatus?': ReleaseStatusSchema,
  'allowed?': 'boolean',
  '+': 'reject',
})

export type ProfileReleaseStatusItemResource = typeof ProfileReleaseStatusItemResourceSchema.infer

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

export type MetadataProfileResource = typeof MetadataProfileResourceSchema.infer

export const WriteAudioTagsTypeSchema = type("'no' | 'newFiles' | 'allFiles' | 'sync'")

export type WriteAudioTagsType = typeof WriteAudioTagsTypeSchema.infer

export const MetadataProviderConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'metadataSource?': 'string | null',
  'writeAudioTags?': WriteAudioTagsTypeSchema,
  'scrubAudioTags?': 'boolean',
  'embedCoverArt?': 'boolean',
  '+': 'reject',
})

export type MetadataProviderConfigResource = typeof MetadataProviderConfigResourceSchema.infer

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

export type MetadataResource = typeof MetadataResourceSchema.infer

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

export type NamingConfigResource = typeof NamingConfigResourceSchema.infer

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

export type NotificationResource = typeof NotificationResourceSchema.infer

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

export type ParsedAlbumInfo = typeof ParsedAlbumInfoSchema.infer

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

export type ParseResource = typeof ParseResourceSchema.infer

export const PingResourceSchema = type({ 'status?': 'string | null', '+': 'reject' })

export type PingResource = typeof PingResourceSchema.infer

export const ProfileFormatItemResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'format?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'score?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})

export type ProfileFormatItemResource = typeof ProfileFormatItemResourceSchema.infer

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

export type QualityDefinitionResource = typeof QualityDefinitionResourceSchema.infer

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

export type QualityProfileQualityItemResource = typeof QualityProfileQualityItemResourceSchema.infer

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

export type QualityProfileResource = typeof QualityProfileResourceSchema.infer

export const QueueBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  '+': 'reject',
})

export type QueueBulkResource = typeof QueueBulkResourceSchema.infer

export const TrackedDownloadStatusSchema = type("'ok' | 'warning' | 'error'")

export type TrackedDownloadStatus = typeof TrackedDownloadStatusSchema.infer

export const TrackedDownloadStateSchema = type(
  "'downloading' | 'downloadFailed' | 'downloadFailedPending' | 'importBlocked' | 'importPending' | 'importing' | 'importFailed' | 'imported' | 'ignored'",
)

export type TrackedDownloadState = typeof TrackedDownloadStateSchema.infer

export const TrackedDownloadStatusMessageSchema = type({
  'title?': 'string | null',
  'messages?': 'string[] | null',
  '+': 'reject',
})

export type TrackedDownloadStatusMessage = typeof TrackedDownloadStatusMessageSchema.infer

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

export type QueueResource = typeof QueueResourceSchema.infer

export const QueueResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(QueueResourceSchema).array()).or('null'),
  '+': 'reject',
})

export type QueueResourcePagingResource = typeof QueueResourcePagingResourceSchema.infer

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

export type QueueStatusResource = typeof QueueStatusResourceSchema.infer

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

export type ReleaseProfileResource = typeof ReleaseProfileResourceSchema.infer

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

export type ReleaseResource = typeof ReleaseResourceSchema.infer

export const RemotePathMappingResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'host?': 'string | null',
  'remotePath?': 'string | null',
  'localPath?': 'string | null',
  '+': 'reject',
})

export type RemotePathMappingResource = typeof RemotePathMappingResourceSchema.infer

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

export type RenameTrackResource = typeof RenameTrackResourceSchema.infer

export const TagDifferenceSchema = type({
  'field?': 'string | null',
  'oldValue?': 'string | null',
  'newValue?': 'string | null',
  '+': 'reject',
})

export type TagDifference = typeof TagDifferenceSchema.infer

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

export type RetagTrackResource = typeof RetagTrackResourceSchema.infer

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

export type RootFolderResource = typeof RootFolderResourceSchema.infer

export const RuntimeModeSchema = type("'console' | 'service' | 'tray'")

export type RuntimeMode = typeof RuntimeModeSchema.infer

export const SearchResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'foreignId?': 'string | null',
  'artist?': ArtistResourceSchema,
  'album?': AlbumResourceSchema,
  '+': 'reject',
})

export type SearchResource = typeof SearchResourceSchema.infer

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

export type SystemResource = typeof SystemResourceSchema.infer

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

export type TagDetailsResource = typeof TagDetailsResourceSchema.infer

export const TagResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'label?': 'string | null',
  '+': 'reject',
})

export type TagResource = typeof TagResourceSchema.infer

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

export type TaskResource = typeof TaskResourceSchema.infer

export const TrackFileListResourceSchema = type({
  'trackFileIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'quality?': QualityModelSchema,
  'sceneName?': 'string | null',
  'releaseGroup?': 'string | null',
  '+': 'reject',
})

export type TrackFileListResource = typeof TrackFileListResourceSchema.infer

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

export type UiConfigResource = typeof UiConfigResourceSchema.infer

export const UpdateChangesSchema = type({
  'new?': 'string[] | null',
  'fixed?': 'string[] | null',
  '+': 'reject',
})

export type UpdateChanges = typeof UpdateChangesSchema.infer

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

export type UpdateResource = typeof UpdateResourceSchema.infer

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
  query: {
    '~standard': type({
      'artistId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'albumIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'foreignAlbumId?': 'string',
      'includeAllArtistAlbums?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': type(AlbumResourceSchema).array()['~standard'] },
})

export const postApiV1AlbumHandler = defineHandler({
  json: { '~standard': AlbumResourceSchema['~standard'] },
  response: { '~standard': AlbumResourceSchema['~standard'] },
})

export const getApiV1AlbumIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AlbumResourceSchema['~standard'] },
})

export const putApiV1AlbumIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AlbumResourceSchema['~standard'] },
  response: { '~standard': AlbumResourceSchema['~standard'] },
})

export const deleteApiV1AlbumIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'deleteFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'addImportListExclusion?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
})

export const putApiV1AlbumMonitorHandler = defineHandler({
  json: { '~standard': AlbumsMonitoredResourceSchema['~standard'] },
})

export const getApiV1AlbumLookupHandler = defineHandler({
  query: { '~standard': type({ 'term?': 'string' })['~standard'] },
  response: { '~standard': type(AlbumResourceSchema).array()['~standard'] },
})

export const postApiV1AlbumstudioHandler = defineHandler({
  json: { '~standard': AlbumStudioResourceSchema['~standard'] },
})

export const getApiHandler = defineHandler({})

export const getApiV1ArtistIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ArtistResourceSchema['~standard'] },
})

export const putApiV1ArtistIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'moveFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ArtistResourceSchema['~standard'] },
  response: { '~standard': ArtistResourceSchema['~standard'] },
})

export const deleteApiV1ArtistIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'deleteFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'addImportListExclusion?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
})

export const getApiV1ArtistHandler = defineHandler({
  query: { '~standard': type({ 'mbId?': 'string.uuid' })['~standard'] },
  response: { '~standard': type(ArtistResourceSchema).array()['~standard'] },
})

export const postApiV1ArtistHandler = defineHandler({
  json: { '~standard': ArtistResourceSchema['~standard'] },
  response: { '~standard': ArtistResourceSchema['~standard'] },
})

export const putApiV1ArtistEditorHandler = defineHandler({
  json: { '~standard': ArtistEditorResourceSchema['~standard'] },
})

export const deleteApiV1ArtistEditorHandler = defineHandler({
  json: { '~standard': ArtistEditorResourceSchema['~standard'] },
})

export const getApiV1ArtistLookupHandler = defineHandler({
  query: { '~standard': type({ 'term?': 'string' })['~standard'] },
  response: { '~standard': type(ArtistResourceSchema).array()['~standard'] },
})

export const getApiV1AutotaggingIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AutoTaggingResourceSchema['~standard'] },
})

export const putApiV1AutotaggingIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': AutoTaggingResourceSchema['~standard'] },
  response: { '~standard': AutoTaggingResourceSchema['~standard'] },
})

export const deleteApiV1AutotaggingIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1AutotaggingHandler = defineHandler({
  response: { '~standard': type(AutoTaggingResourceSchema).array()['~standard'] },
})

export const postApiV1AutotaggingHandler = defineHandler({
  json: { '~standard': AutoTaggingResourceSchema['~standard'] },
  response: { '~standard': AutoTaggingResourceSchema['~standard'] },
})

export const getApiV1AutotaggingSchemaHandler = defineHandler({})

export const getApiV1SystemBackupHandler = defineHandler({
  response: { '~standard': type(BackupResourceSchema).array()['~standard'] },
})

export const deleteApiV1SystemBackupIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiV1SystemBackupRestoreIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiV1SystemBackupRestoreUploadHandler = defineHandler({})

export const getApiV1BlocklistHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sortKey?': 'string',
      'sortDirection?': SortDirectionSchema,
    })['~standard'],
  },
  response: { '~standard': BlocklistResourcePagingResourceSchema['~standard'] },
})

export const deleteApiV1BlocklistIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const deleteApiV1BlocklistBulkHandler = defineHandler({
  json: { '~standard': BlocklistBulkResourceSchema['~standard'] },
})

export const getApiV1CalendarHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'unmonitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tags?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(AlbumResourceSchema).array()['~standard'] },
})

export const getApiV1CalendarIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AlbumResourceSchema['~standard'] },
})

export const getApiV1CommandIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': CommandResourceSchema['~standard'] },
})

export const deleteApiV1CommandIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1CommandHandler = defineHandler({
  response: { '~standard': type(CommandResourceSchema).array()['~standard'] },
})

export const postApiV1CommandHandler = defineHandler({
  json: { '~standard': CommandResourceSchema['~standard'] },
  response: { '~standard': CommandResourceSchema['~standard'] },
})

export const getApiV1CustomfilterIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': CustomFilterResourceSchema['~standard'] },
})

export const putApiV1CustomfilterIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': CustomFilterResourceSchema['~standard'] },
  response: { '~standard': CustomFilterResourceSchema['~standard'] },
})

export const deleteApiV1CustomfilterIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1CustomfilterHandler = defineHandler({
  response: { '~standard': type(CustomFilterResourceSchema).array()['~standard'] },
})

export const postApiV1CustomfilterHandler = defineHandler({
  json: { '~standard': CustomFilterResourceSchema['~standard'] },
  response: { '~standard': CustomFilterResourceSchema['~standard'] },
})

export const getApiV1CustomformatIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': CustomFormatResourceSchema['~standard'] },
})

export const putApiV1CustomformatIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': CustomFormatResourceSchema['~standard'] },
  response: { '~standard': CustomFormatResourceSchema['~standard'] },
})

export const deleteApiV1CustomformatIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1CustomformatHandler = defineHandler({
  response: { '~standard': type(CustomFormatResourceSchema).array()['~standard'] },
})

export const postApiV1CustomformatHandler = defineHandler({
  json: { '~standard': CustomFormatResourceSchema['~standard'] },
  response: { '~standard': CustomFormatResourceSchema['~standard'] },
})

export const putApiV1CustomformatBulkHandler = defineHandler({
  json: { '~standard': CustomFormatBulkResourceSchema['~standard'] },
  response: { '~standard': CustomFormatResourceSchema['~standard'] },
})

export const deleteApiV1CustomformatBulkHandler = defineHandler({
  json: { '~standard': CustomFormatBulkResourceSchema['~standard'] },
})

export const getApiV1CustomformatSchemaHandler = defineHandler({})

export const getApiV1WantedCutoffHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sortKey?': 'string',
      'sortDirection?': SortDirectionSchema,
      'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'monitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': AlbumResourcePagingResourceSchema['~standard'] },
})

export const getApiV1WantedCutoffIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AlbumResourceSchema['~standard'] },
})

export const getApiV1DelayprofileHandler = defineHandler({
  response: { '~standard': type(DelayProfileResourceSchema).array()['~standard'] },
})

export const postApiV1DelayprofileHandler = defineHandler({
  json: { '~standard': DelayProfileResourceSchema['~standard'] },
  response: { '~standard': DelayProfileResourceSchema['~standard'] },
})

export const getApiV1DelayprofileIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': DelayProfileResourceSchema['~standard'] },
})

export const putApiV1DelayprofileIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': DelayProfileResourceSchema['~standard'] },
  response: { '~standard': DelayProfileResourceSchema['~standard'] },
})

export const deleteApiV1DelayprofileIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const putApiV1DelayprofileReorderIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'afterId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1DiskspaceHandler = defineHandler({
  response: { '~standard': type(DiskSpaceResourceSchema).array()['~standard'] },
})

export const getApiV1DownloadclientIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': DownloadClientResourceSchema['~standard'] },
})

export const putApiV1DownloadclientIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': DownloadClientResourceSchema['~standard'] },
  response: { '~standard': DownloadClientResourceSchema['~standard'] },
})

export const deleteApiV1DownloadclientIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1DownloadclientHandler = defineHandler({
  response: { '~standard': type(DownloadClientResourceSchema).array()['~standard'] },
})

export const postApiV1DownloadclientHandler = defineHandler({
  query: {
    '~standard': type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': DownloadClientResourceSchema['~standard'] },
  response: { '~standard': DownloadClientResourceSchema['~standard'] },
})

export const putApiV1DownloadclientBulkHandler = defineHandler({
  json: { '~standard': DownloadClientBulkResourceSchema['~standard'] },
  response: { '~standard': DownloadClientResourceSchema['~standard'] },
})

export const deleteApiV1DownloadclientBulkHandler = defineHandler({
  json: { '~standard': DownloadClientBulkResourceSchema['~standard'] },
})

export const getApiV1DownloadclientSchemaHandler = defineHandler({
  response: { '~standard': type(DownloadClientResourceSchema).array()['~standard'] },
})

export const postApiV1DownloadclientTestHandler = defineHandler({
  query: {
    '~standard': type({
      'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': DownloadClientResourceSchema['~standard'] },
})

export const postApiV1DownloadclientTestallHandler = defineHandler({})

export const postApiV1DownloadclientActionNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': DownloadClientResourceSchema['~standard'] },
})

export const getApiV1ConfigDownloadclientIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': DownloadClientConfigResourceSchema['~standard'] },
})

export const putApiV1ConfigDownloadclientIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': DownloadClientConfigResourceSchema['~standard'] },
  response: { '~standard': DownloadClientConfigResourceSchema['~standard'] },
})

export const getApiV1ConfigDownloadclientHandler = defineHandler({
  response: { '~standard': DownloadClientConfigResourceSchema['~standard'] },
})

export const getApiV1FilesystemHandler = defineHandler({
  query: {
    '~standard': type({
      'path?': 'string',
      'includeFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'allowFoldersWithoutTrailingSlashes?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
})

export const getApiV1FilesystemTypeHandler = defineHandler({
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const getApiV1FilesystemMediafilesHandler = defineHandler({
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
})

export const getApiV1HealthHandler = defineHandler({
  response: { '~standard': type(HealthResourceSchema).array()['~standard'] },
})

export const getApiV1HistoryHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sortKey?': 'string',
      'sortDirection?': SortDirectionSchema,
      'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeAlbum?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeTrack?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'eventType?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'albumId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'downloadId?': 'string',
      'artistIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'quality?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': HistoryResourcePagingResourceSchema['~standard'] },
})

export const getApiV1HistorySinceHandler = defineHandler({
  query: {
    '~standard': type({
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'eventType?': EntityHistoryEventTypeSchema,
      'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeAlbum?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeTrack?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(HistoryResourceSchema).array()['~standard'] },
})

export const getApiV1HistoryArtistHandler = defineHandler({
  query: {
    '~standard': type({
      'artistId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'albumId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'eventType?': EntityHistoryEventTypeSchema,
      'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeAlbum?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeTrack?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(HistoryResourceSchema).array()['~standard'] },
})

export const postApiV1HistoryFailedIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1ConfigHostIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': HostConfigResourceSchema['~standard'] },
})

export const putApiV1ConfigHostIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': HostConfigResourceSchema['~standard'] },
  response: { '~standard': HostConfigResourceSchema['~standard'] },
})

export const getApiV1ConfigHostHandler = defineHandler({
  response: { '~standard': HostConfigResourceSchema['~standard'] },
})

export const getApiV1ImportlistIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ImportListResourceSchema['~standard'] },
})

export const putApiV1ImportlistIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ImportListResourceSchema['~standard'] },
  response: { '~standard': ImportListResourceSchema['~standard'] },
})

export const deleteApiV1ImportlistIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1ImportlistHandler = defineHandler({
  response: { '~standard': type(ImportListResourceSchema).array()['~standard'] },
})

export const postApiV1ImportlistHandler = defineHandler({
  query: {
    '~standard': type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ImportListResourceSchema['~standard'] },
  response: { '~standard': ImportListResourceSchema['~standard'] },
})

export const putApiV1ImportlistBulkHandler = defineHandler({
  json: { '~standard': ImportListBulkResourceSchema['~standard'] },
  response: { '~standard': ImportListResourceSchema['~standard'] },
})

export const deleteApiV1ImportlistBulkHandler = defineHandler({
  json: { '~standard': ImportListBulkResourceSchema['~standard'] },
})

export const getApiV1ImportlistSchemaHandler = defineHandler({
  response: { '~standard': type(ImportListResourceSchema).array()['~standard'] },
})

export const postApiV1ImportlistTestHandler = defineHandler({
  query: {
    '~standard': type({
      'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': ImportListResourceSchema['~standard'] },
})

export const postApiV1ImportlistTestallHandler = defineHandler({})

export const postApiV1ImportlistActionNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': ImportListResourceSchema['~standard'] },
})

export const getApiV1ImportlistexclusionIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ImportListExclusionResourceSchema['~standard'] },
})

export const putApiV1ImportlistexclusionIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ImportListExclusionResourceSchema['~standard'] },
  response: { '~standard': ImportListExclusionResourceSchema['~standard'] },
})

export const deleteApiV1ImportlistexclusionIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1ImportlistexclusionHandler = defineHandler({
  response: { '~standard': type(ImportListExclusionResourceSchema).array()['~standard'] },
})

export const postApiV1ImportlistexclusionHandler = defineHandler({
  json: { '~standard': ImportListExclusionResourceSchema['~standard'] },
  response: { '~standard': ImportListExclusionResourceSchema['~standard'] },
})

export const getApiV1IndexerIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': IndexerResourceSchema['~standard'] },
})

export const putApiV1IndexerIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IndexerResourceSchema['~standard'] },
  response: { '~standard': IndexerResourceSchema['~standard'] },
})

export const deleteApiV1IndexerIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1IndexerHandler = defineHandler({
  response: { '~standard': type(IndexerResourceSchema).array()['~standard'] },
})

export const postApiV1IndexerHandler = defineHandler({
  query: {
    '~standard': type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IndexerResourceSchema['~standard'] },
  response: { '~standard': IndexerResourceSchema['~standard'] },
})

export const putApiV1IndexerBulkHandler = defineHandler({
  json: { '~standard': IndexerBulkResourceSchema['~standard'] },
  response: { '~standard': IndexerResourceSchema['~standard'] },
})

export const deleteApiV1IndexerBulkHandler = defineHandler({
  json: { '~standard': IndexerBulkResourceSchema['~standard'] },
})

export const getApiV1IndexerSchemaHandler = defineHandler({
  response: { '~standard': type(IndexerResourceSchema).array()['~standard'] },
})

export const postApiV1IndexerTestHandler = defineHandler({
  query: {
    '~standard': type({
      'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': IndexerResourceSchema['~standard'] },
})

export const postApiV1IndexerTestallHandler = defineHandler({})

export const postApiV1IndexerActionNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': IndexerResourceSchema['~standard'] },
})

export const getApiV1ConfigIndexerIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': IndexerConfigResourceSchema['~standard'] },
})

export const putApiV1ConfigIndexerIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': IndexerConfigResourceSchema['~standard'] },
  response: { '~standard': IndexerConfigResourceSchema['~standard'] },
})

export const getApiV1ConfigIndexerHandler = defineHandler({
  response: { '~standard': IndexerConfigResourceSchema['~standard'] },
})

export const getApiV1IndexerflagHandler = defineHandler({
  response: { '~standard': type(IndexerFlagResourceSchema).array()['~standard'] },
})

export const getApiV1LanguageIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': LanguageResourceSchema['~standard'] },
})

export const getApiV1LanguageHandler = defineHandler({
  response: { '~standard': type(LanguageResourceSchema).array()['~standard'] },
})

export const getApiV1LocalizationHandler = defineHandler({
  response: { '~standard': LocalizationResourceSchema['~standard'] },
})

export const getApiV1LogHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sortKey?': 'string',
      'sortDirection?': SortDirectionSchema,
      'level?': 'string',
    })['~standard'],
  },
  response: { '~standard': LogResourcePagingResourceSchema['~standard'] },
})

export const getApiV1LogFileHandler = defineHandler({
  response: { '~standard': type(LogFileResourceSchema).array()['~standard'] },
})

export const getApiV1LogFileFilenameHandler = defineHandler({
  param: {
    '~standard': type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) })['~standard'],
  },
})

export const getApiV1ManualimportHandler = defineHandler({
  query: {
    '~standard': type({
      'folder?': 'string',
      'downloadId?': 'string',
      'artistId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'filterExistingFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'replaceExistingFiles?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': type(ManualImportResourceSchema).array()['~standard'] },
})

export const postApiV1ManualimportHandler = defineHandler({
  json: { '~standard': type(ManualImportUpdateResourceSchema).array()['~standard'] },
})

export const getApiV1MediacoverArtistArtistIdFilenameHandler = defineHandler({
  param: {
    '~standard': type({
      artistId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      filename: type('string').and(/(.+)\.(jpg|png|gif)/),
    })['~standard'],
  },
})

export const getApiV1MediacoverAlbumAlbumIdFilenameHandler = defineHandler({
  param: {
    '~standard': type({
      albumId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      filename: type('string').and(/(.+)\.(jpg|png|gif)/),
    })['~standard'],
  },
})

export const getApiV1ConfigMediamanagementIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MediaManagementConfigResourceSchema['~standard'] },
})

export const putApiV1ConfigMediamanagementIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': MediaManagementConfigResourceSchema['~standard'] },
  response: { '~standard': MediaManagementConfigResourceSchema['~standard'] },
})

export const getApiV1ConfigMediamanagementHandler = defineHandler({
  response: { '~standard': MediaManagementConfigResourceSchema['~standard'] },
})

export const getApiV1MetadataIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MetadataResourceSchema['~standard'] },
})

export const putApiV1MetadataIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': MetadataResourceSchema['~standard'] },
  response: { '~standard': MetadataResourceSchema['~standard'] },
})

export const deleteApiV1MetadataIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1MetadataHandler = defineHandler({
  response: { '~standard': type(MetadataResourceSchema).array()['~standard'] },
})

export const postApiV1MetadataHandler = defineHandler({
  query: {
    '~standard': type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': MetadataResourceSchema['~standard'] },
  response: { '~standard': MetadataResourceSchema['~standard'] },
})

export const getApiV1MetadataSchemaHandler = defineHandler({
  response: { '~standard': type(MetadataResourceSchema).array()['~standard'] },
})

export const postApiV1MetadataTestHandler = defineHandler({
  query: {
    '~standard': type({
      'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': MetadataResourceSchema['~standard'] },
})

export const postApiV1MetadataTestallHandler = defineHandler({})

export const postApiV1MetadataActionNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': MetadataResourceSchema['~standard'] },
})

export const getApiV1MetadataprofileHandler = defineHandler({
  response: { '~standard': type(MetadataProfileResourceSchema).array()['~standard'] },
})

export const postApiV1MetadataprofileHandler = defineHandler({
  json: { '~standard': MetadataProfileResourceSchema['~standard'] },
  response: { '~standard': MetadataProfileResourceSchema['~standard'] },
})

export const getApiV1MetadataprofileIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MetadataProfileResourceSchema['~standard'] },
})

export const putApiV1MetadataprofileIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': MetadataProfileResourceSchema['~standard'] },
  response: { '~standard': MetadataProfileResourceSchema['~standard'] },
})

export const deleteApiV1MetadataprofileIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1MetadataprofileSchemaHandler = defineHandler({
  response: { '~standard': MetadataProfileResourceSchema['~standard'] },
})

export const getApiV1ConfigMetadataproviderIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MetadataProviderConfigResourceSchema['~standard'] },
})

export const putApiV1ConfigMetadataproviderIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': MetadataProviderConfigResourceSchema['~standard'] },
  response: { '~standard': MetadataProviderConfigResourceSchema['~standard'] },
})

export const getApiV1ConfigMetadataproviderHandler = defineHandler({
  response: { '~standard': MetadataProviderConfigResourceSchema['~standard'] },
})

export const getApiV1WantedMissingHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sortKey?': 'string',
      'sortDirection?': SortDirectionSchema,
      'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'monitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': AlbumResourcePagingResourceSchema['~standard'] },
})

export const getApiV1WantedMissingIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': AlbumResourceSchema['~standard'] },
})

export const getApiV1ConfigNamingIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': NamingConfigResourceSchema['~standard'] },
})

export const putApiV1ConfigNamingIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': NamingConfigResourceSchema['~standard'] },
  response: { '~standard': NamingConfigResourceSchema['~standard'] },
})

export const getApiV1ConfigNamingHandler = defineHandler({
  response: { '~standard': NamingConfigResourceSchema['~standard'] },
})

export const getApiV1ConfigNamingExamplesHandler = defineHandler({
  query: {
    '~standard': type({
      'renameTracks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'replaceIllegalCharacters?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'colonReplacementFormat?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'standardTrackFormat?': 'string',
      'multiDiscTrackFormat?': 'string',
      'artistFolderFormat?': 'string',
      'includeArtistName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeAlbumTitle?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeQuality?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'replaceSpaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'separator?': 'string',
      'numberStyle?': 'string',
      'id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'resourceName?': 'string',
    })['~standard'],
  },
})

export const getApiV1NotificationIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': NotificationResourceSchema['~standard'] },
})

export const putApiV1NotificationIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': NotificationResourceSchema['~standard'] },
  response: { '~standard': NotificationResourceSchema['~standard'] },
})

export const deleteApiV1NotificationIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1NotificationHandler = defineHandler({
  response: { '~standard': type(NotificationResourceSchema).array()['~standard'] },
})

export const postApiV1NotificationHandler = defineHandler({
  query: {
    '~standard': type({
      'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': NotificationResourceSchema['~standard'] },
  response: { '~standard': NotificationResourceSchema['~standard'] },
})

export const getApiV1NotificationSchemaHandler = defineHandler({
  response: { '~standard': type(NotificationResourceSchema).array()['~standard'] },
})

export const postApiV1NotificationTestHandler = defineHandler({
  query: {
    '~standard': type({
      'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': NotificationResourceSchema['~standard'] },
})

export const postApiV1NotificationTestallHandler = defineHandler({})

export const postApiV1NotificationActionNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': NotificationResourceSchema['~standard'] },
})

export const getApiV1ParseHandler = defineHandler({
  query: { '~standard': type({ 'title?': 'string' })['~standard'] },
  response: { '~standard': ParseResourceSchema['~standard'] },
})

export const getApiV1QualitydefinitionIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': QualityDefinitionResourceSchema['~standard'] },
})

export const putApiV1QualitydefinitionIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': QualityDefinitionResourceSchema['~standard'] },
  response: { '~standard': QualityDefinitionResourceSchema['~standard'] },
})

export const getApiV1QualitydefinitionHandler = defineHandler({
  response: { '~standard': type(QualityDefinitionResourceSchema).array()['~standard'] },
})

export const putApiV1QualitydefinitionUpdateHandler = defineHandler({
  json: { '~standard': type(QualityDefinitionResourceSchema).array()['~standard'] },
})

export const getApiV1QualityprofileHandler = defineHandler({
  response: { '~standard': type(QualityProfileResourceSchema).array()['~standard'] },
})

export const postApiV1QualityprofileHandler = defineHandler({
  json: { '~standard': QualityProfileResourceSchema['~standard'] },
  response: { '~standard': QualityProfileResourceSchema['~standard'] },
})

export const getApiV1QualityprofileIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': QualityProfileResourceSchema['~standard'] },
})

export const putApiV1QualityprofileIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': QualityProfileResourceSchema['~standard'] },
  response: { '~standard': QualityProfileResourceSchema['~standard'] },
})

export const deleteApiV1QualityprofileIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1QualityprofileSchemaHandler = defineHandler({
  response: { '~standard': QualityProfileResourceSchema['~standard'] },
})

export const deleteApiV1QueueIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'removeFromClient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'blocklist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'skipRedownload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'changeCategory?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const deleteApiV1QueueBulkHandler = defineHandler({
  query: {
    '~standard': type({
      'removeFromClient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'blocklist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'skipRedownload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'changeCategory?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': QueueBulkResourceSchema['~standard'] },
})

export const getApiV1QueueHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sortKey?': 'string',
      'sortDirection?': SortDirectionSchema,
      'includeUnknownArtistItems?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeAlbum?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'artistIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'protocol?': DownloadProtocolSchema,
      'quality?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': QueueResourcePagingResourceSchema['~standard'] },
})

export const postApiV1QueueGrabIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const postApiV1QueueGrabBulkHandler = defineHandler({
  json: { '~standard': QueueBulkResourceSchema['~standard'] },
})

export const getApiV1QueueDetailsHandler = defineHandler({
  query: {
    '~standard': type({
      'artistId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'albumIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeAlbum?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(QueueResourceSchema).array()['~standard'] },
})

export const getApiV1QueueStatusHandler = defineHandler({
  response: { '~standard': QueueStatusResourceSchema['~standard'] },
})

export const getApiV1ReleaseHandler = defineHandler({
  query: {
    '~standard': type({
      'albumId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'artistId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(ReleaseResourceSchema).array()['~standard'] },
})

export const postApiV1ReleaseHandler = defineHandler({
  json: { '~standard': ReleaseResourceSchema['~standard'] },
  response: { '~standard': ReleaseResourceSchema['~standard'] },
})

export const getApiV1ReleaseprofileIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ReleaseProfileResourceSchema['~standard'] },
})

export const putApiV1ReleaseprofileIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ReleaseProfileResourceSchema['~standard'] },
  response: { '~standard': ReleaseProfileResourceSchema['~standard'] },
})

export const deleteApiV1ReleaseprofileIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1ReleaseprofileHandler = defineHandler({
  response: { '~standard': type(ReleaseProfileResourceSchema).array()['~standard'] },
})

export const postApiV1ReleaseprofileHandler = defineHandler({
  json: { '~standard': ReleaseProfileResourceSchema['~standard'] },
  response: { '~standard': ReleaseProfileResourceSchema['~standard'] },
})

export const postApiV1ReleasePushHandler = defineHandler({
  json: { '~standard': ReleaseResourceSchema['~standard'] },
  response: { '~standard': ReleaseResourceSchema['~standard'] },
})

export const getApiV1RemotepathmappingIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': RemotePathMappingResourceSchema['~standard'] },
})

export const putApiV1RemotepathmappingIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': RemotePathMappingResourceSchema['~standard'] },
  response: { '~standard': RemotePathMappingResourceSchema['~standard'] },
})

export const deleteApiV1RemotepathmappingIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1RemotepathmappingHandler = defineHandler({
  response: { '~standard': type(RemotePathMappingResourceSchema).array()['~standard'] },
})

export const postApiV1RemotepathmappingHandler = defineHandler({
  json: { '~standard': RemotePathMappingResourceSchema['~standard'] },
  response: { '~standard': RemotePathMappingResourceSchema['~standard'] },
})

export const getApiV1RenameHandler = defineHandler({
  query: {
    '~standard': type({
      'artistId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'albumId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(RenameTrackResourceSchema).array()['~standard'] },
})

export const getApiV1RetagHandler = defineHandler({
  query: {
    '~standard': type({
      'artistId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'albumId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': type(RetagTrackResourceSchema).array()['~standard'] },
})

export const getApiV1RootfolderIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': RootFolderResourceSchema['~standard'] },
})

export const putApiV1RootfolderIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': RootFolderResourceSchema['~standard'] },
  response: { '~standard': RootFolderResourceSchema['~standard'] },
})

export const deleteApiV1RootfolderIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1RootfolderHandler = defineHandler({
  response: { '~standard': type(RootFolderResourceSchema).array()['~standard'] },
})

export const postApiV1RootfolderHandler = defineHandler({
  json: { '~standard': RootFolderResourceSchema['~standard'] },
  response: { '~standard': RootFolderResourceSchema['~standard'] },
})

export const getApiV1SearchHandler = defineHandler({
  query: { '~standard': type({ 'term?': 'string' })['~standard'] },
  response: { '~standard': type(SearchResourceSchema).array()['~standard'] },
})

export const getApiV1SystemStatusHandler = defineHandler({
  response: { '~standard': SystemResourceSchema['~standard'] },
})

export const getApiV1SystemRoutesHandler = defineHandler({})

export const getApiV1SystemRoutesDuplicateHandler = defineHandler({})

export const postApiV1SystemShutdownHandler = defineHandler({})

export const postApiV1SystemRestartHandler = defineHandler({})

export const getApiV1TagIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': TagResourceSchema['~standard'] },
})

export const putApiV1TagIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': TagResourceSchema['~standard'] },
  response: { '~standard': TagResourceSchema['~standard'] },
})

export const deleteApiV1TagIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1TagHandler = defineHandler({
  response: { '~standard': type(TagResourceSchema).array()['~standard'] },
})

export const postApiV1TagHandler = defineHandler({
  json: { '~standard': TagResourceSchema['~standard'] },
  response: { '~standard': TagResourceSchema['~standard'] },
})

export const getApiV1TagDetailIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': TagDetailsResourceSchema['~standard'] },
})

export const getApiV1TagDetailHandler = defineHandler({
  response: { '~standard': type(TagDetailsResourceSchema).array()['~standard'] },
})

export const getApiV1SystemTaskHandler = defineHandler({
  response: { '~standard': type(TaskResourceSchema).array()['~standard'] },
})

export const getApiV1SystemTaskIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': TaskResourceSchema['~standard'] },
})

export const getApiV1TrackHandler = defineHandler({
  query: {
    '~standard': type({
      'artistId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'albumId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'albumReleaseId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'trackIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type(TrackResourceSchema).array()['~standard'] },
})

export const getApiV1TrackIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': TrackResourceSchema['~standard'] },
})

export const getApiV1TrackfileIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': TrackFileResourceSchema['~standard'] },
})

export const putApiV1TrackfileIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': TrackFileResourceSchema['~standard'] },
  response: { '~standard': TrackFileResourceSchema['~standard'] },
})

export const deleteApiV1TrackfileIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
})

export const getApiV1TrackfileHandler = defineHandler({
  query: {
    '~standard': type({
      'artistId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'trackFileIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'albumId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'unmapped?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(TrackFileResourceSchema).array()['~standard'] },
})

export const putApiV1TrackfileEditorHandler = defineHandler({
  json: { '~standard': TrackFileListResourceSchema['~standard'] },
})

export const deleteApiV1TrackfileBulkHandler = defineHandler({
  json: { '~standard': TrackFileListResourceSchema['~standard'] },
})

export const getApiV1ConfigUiIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': UiConfigResourceSchema['~standard'] },
})

export const putApiV1ConfigUiIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': UiConfigResourceSchema['~standard'] },
  response: { '~standard': UiConfigResourceSchema['~standard'] },
})

export const getApiV1ConfigUiHandler = defineHandler({
  response: { '~standard': UiConfigResourceSchema['~standard'] },
})

export const getApiV1UpdateHandler = defineHandler({
  response: { '~standard': type(UpdateResourceSchema).array()['~standard'] },
})

export const getApiV1LogFileUpdateHandler = defineHandler({
  response: { '~standard': type(LogFileResourceSchema).array()['~standard'] },
})

export const getApiV1LogFileUpdateFilenameHandler = defineHandler({
  param: {
    '~standard': type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) })['~standard'],
  },
})

export const getLoginHandler = defineHandler({})

export const postLoginHandler = defineHandler({
  query: { '~standard': type({ 'returnUrl?': 'string' })['~standard'] },
  form: {
    '~standard': type({ 'username?': 'string', 'password?': 'string', 'rememberMe?': 'string' })[
      '~standard'
    ],
  },
})

export const getLogoutHandler = defineHandler({})

export const getFeedV1CalendarLidarrIcsHandler = defineHandler({
  query: {
    '~standard': type({
      'pastDays?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'futureDays?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tags?': 'string',
      'unmonitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const getPingHandler = defineHandler({
  response: { '~standard': PingResourceSchema['~standard'] },
})

export const headPingHandler = defineHandler({
  response: { '~standard': PingResourceSchema['~standard'] },
})

export const getContentPathHandler = defineHandler({
  param: { '~standard': type({ path: type('string').and(/^(?!api\/).*/) })['~standard'] },
})

export const getHandler = defineHandler({
  param: { '~standard': type({ path: 'string' })['~standard'] },
})

export const getPathHandler = defineHandler({
  param: { '~standard': type({ path: type('string').and(/^(?!(api|feed)\/).*/) })['~standard'] },
})
