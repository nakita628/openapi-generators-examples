import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AlbumAddTypeSchema = type("'automatic' | 'manual'").configure({ ref: 'AlbumAddType' })

export type AlbumAddType = typeof AlbumAddTypeSchema.infer

export const AddAlbumOptionsSchema = type({
  'addType?': AlbumAddTypeSchema,
  'searchForNewAlbum?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'AddAlbumOptions' })

export type AddAlbumOptions = typeof AddAlbumOptionsSchema.infer

export const MonitorTypesSchema = type(
  "'all' | 'future' | 'missing' | 'existing' | 'latest' | 'first' | 'none' | 'unknown'",
).configure({ ref: 'MonitorTypes' })

export type MonitorTypes = typeof MonitorTypesSchema.infer

export const AddArtistOptionsSchema = type({
  'monitor?': MonitorTypesSchema,
  'albumsToMonitor?': 'string[] | null',
  'monitored?': 'boolean',
  'searchForMissingAlbums?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'AddArtistOptions' })

export type AddArtistOptions = typeof AddArtistOptionsSchema.infer

export const MediumResourceSchema = type({
  'mediumNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'mediumName?': 'string | null',
  'mediumFormat?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'MediumResource' })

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
}).configure({ ref: 'AlbumReleaseResource' })

export type AlbumReleaseResource = typeof AlbumReleaseResourceSchema.infer

export const RatingsSchema = type({
  'votes?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'value?': 'number',
  '+': 'reject',
}).configure({ ref: 'Ratings' })

export type Ratings = typeof RatingsSchema.infer

export const ArtistStatusTypeSchema = type("'continuing' | 'ended' | 'deleted'").configure({
  ref: 'ArtistStatusType',
})

export type ArtistStatusType = typeof ArtistStatusTypeSchema.infer

export const LinksSchema = type({
  'url?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'Links' })

export type Links = typeof LinksSchema.infer

export const MediaCoverTypesSchema = type(
  "'unknown' | 'poster' | 'banner' | 'fanart' | 'screenshot' | 'headshot' | 'cover' | 'disc' | 'logo' | 'clearlogo'",
).configure({ ref: 'MediaCoverTypes' })

export type MediaCoverTypes = typeof MediaCoverTypesSchema.infer

export const MediaCoverSchema = type({
  'url?': 'string | null',
  'coverType?': MediaCoverTypesSchema,
  'extension?': 'string | null',
  'remoteUrl?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'MediaCover' })

export type MediaCover = typeof MediaCoverSchema.infer

export const MemberSchema = type({
  'name?': 'string | null',
  'instrument?': 'string | null',
  'images?': type(type(MediaCoverSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'Member' })

export type Member = typeof MemberSchema.infer

export const NewItemMonitorTypesSchema = type("'all' | 'none' | 'new'").configure({
  ref: 'NewItemMonitorTypes',
})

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
}).configure({ ref: 'ArtistStatisticsResource' })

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
}).configure({ ref: 'AlbumStatisticsResource' })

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
})
  .export()
  .AlbumResourceSchema.configure({ ref: 'AlbumResource' })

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
})
  .export()
  .ArtistResourceSchema.configure({ ref: 'ArtistResource' })

export type ArtistResource = typeof ArtistResourceSchema.infer

export const SortDirectionSchema = type("'default' | 'ascending' | 'descending'").configure({
  ref: 'SortDirection',
})

export type SortDirection = typeof SortDirectionSchema.infer

export const AlbumResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(AlbumResourceSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'AlbumResourcePagingResource' })

export type AlbumResourcePagingResource = typeof AlbumResourcePagingResourceSchema.infer

export const AlbumStudioArtistResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'monitored?': 'boolean | null',
  'albums?': type(type(AlbumResourceSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'AlbumStudioArtistResource' })

export type AlbumStudioArtistResource = typeof AlbumStudioArtistResourceSchema.infer

export const MonitoringOptionsSchema = type({
  'monitor?': MonitorTypesSchema,
  'albumsToMonitor?': 'string[] | null',
  'monitored?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'MonitoringOptions' })

export type MonitoringOptions = typeof MonitoringOptionsSchema.infer

export const AlbumStudioResourceSchema = type({
  'artist?': type(type(AlbumStudioArtistResourceSchema).array()).or('null'),
  'monitoringOptions?': MonitoringOptionsSchema,
  'monitorNewItems?': NewItemMonitorTypesSchema,
  '+': 'reject',
}).configure({ ref: 'AlbumStudioResource' })

export type AlbumStudioResource = typeof AlbumStudioResourceSchema.infer

export const AlbumsMonitoredResourceSchema = type({
  'albumIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'monitored?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'AlbumsMonitoredResource' })

export type AlbumsMonitoredResource = typeof AlbumsMonitoredResourceSchema.infer

export const AllowFingerprintingSchema = type("'never' | 'newFiles' | 'allFiles'").configure({
  ref: 'AllowFingerprinting',
})

export type AllowFingerprinting = typeof AllowFingerprintingSchema.infer

export const ApplyTagsSchema = type("'add' | 'remove' | 'replace'").configure({ ref: 'ApplyTags' })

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
}).configure({ ref: 'ArtistEditorResource' })

export type ArtistEditorResource = typeof ArtistEditorResourceSchema.infer

export const ArtistTitleInfoSchema = type({
  'title?': 'string | null',
  'titleWithoutYear?': 'string | null',
  'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ArtistTitleInfo' })

export type ArtistTitleInfo = typeof ArtistTitleInfoSchema.infer

export const AuthenticationRequiredTypeSchema = type(
  "'enabled' | 'disabledForLocalAddresses'",
).configure({ ref: 'AuthenticationRequiredType' })

export type AuthenticationRequiredType = typeof AuthenticationRequiredTypeSchema.infer

export const AuthenticationTypeSchema = type("'none' | 'basic' | 'forms' | 'external'").configure({
  ref: 'AuthenticationType',
})

export type AuthenticationType = typeof AuthenticationTypeSchema.infer

export const SelectOptionSchema = type({
  'value?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'order?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hint?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'SelectOption' })

export type SelectOption = typeof SelectOptionSchema.infer

export const PrivacyLevelSchema = type("'normal' | 'password' | 'apiKey' | 'userName'").configure({
  ref: 'PrivacyLevel',
})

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
}).configure({ ref: 'Field' })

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
}).configure({ ref: 'AutoTaggingSpecificationSchema' })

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
}).configure({ ref: 'AutoTaggingResource' })

export type AutoTaggingResource = typeof AutoTaggingResourceSchema.infer

export const BackupTypeSchema = type("'scheduled' | 'manual' | 'update'").configure({
  ref: 'BackupType',
})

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
}).configure({ ref: 'BackupResource' })

export type BackupResource = typeof BackupResourceSchema.infer

export const BlocklistBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  '+': 'reject',
}).configure({ ref: 'BlocklistBulkResource' })

export type BlocklistBulkResource = typeof BlocklistBulkResourceSchema.infer

export const QualitySchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'Quality' })

export type Quality = typeof QualitySchema.infer

export const RevisionSchema = type({
  'version?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'real?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'isRepack?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'Revision' })

export type Revision = typeof RevisionSchema.infer

export const QualityModelSchema = type({
  'quality?': QualitySchema,
  'revision?': RevisionSchema,
  '+': 'reject',
}).configure({ ref: 'QualityModel' })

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
})
  .export()
  .CustomFormatSpecificationSchemaSchema.configure({ ref: 'CustomFormatSpecificationSchema' })

export type CustomFormatSpecificationSchema = typeof CustomFormatSpecificationSchemaSchema.infer

export const CustomFormatResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'includeCustomFormatWhenRenaming?': 'boolean | null',
  'specifications?': type(type(CustomFormatSpecificationSchemaSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'CustomFormatResource' })

export type CustomFormatResource = typeof CustomFormatResourceSchema.infer

export const DownloadProtocolSchema = type("'unknown' | 'usenet' | 'torrent'").configure({
  ref: 'DownloadProtocol',
})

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
}).configure({ ref: 'BlocklistResource' })

export type BlocklistResource = typeof BlocklistResourceSchema.infer

export const BlocklistResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(BlocklistResourceSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'BlocklistResourcePagingResource' })

export type BlocklistResourcePagingResource = typeof BlocklistResourcePagingResourceSchema.infer

export const CertificateValidationTypeSchema = type(
  "'enabled' | 'disabledForLocalAddresses' | 'disabled'",
).configure({ ref: 'CertificateValidationType' })

export type CertificateValidationType = typeof CertificateValidationTypeSchema.infer

export const CommandTriggerSchema = type("'unspecified' | 'manual' | 'scheduled'").configure({
  ref: 'CommandTrigger',
})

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
}).configure({ ref: 'Command' })

export type Command = typeof CommandSchema.infer

export const CommandPrioritySchema = type("'normal' | 'high' | 'low'").configure({
  ref: 'CommandPriority',
})

export type CommandPriority = typeof CommandPrioritySchema.infer

export const CommandStatusSchema = type(
  "'queued' | 'started' | 'completed' | 'failed' | 'aborted' | 'cancelled' | 'orphaned'",
).configure({ ref: 'CommandStatus' })

export type CommandStatus = typeof CommandStatusSchema.infer

export const CommandResultSchema = type("'unknown' | 'successful' | 'unsuccessful'").configure({
  ref: 'CommandResult',
})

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
}).configure({ ref: 'CommandResource' })

export type CommandResource = typeof CommandResourceSchema.infer

export const CustomFilterResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'type?': 'string | null',
  'label?': 'string | null',
  'filters?': type(type(type({ '[string]': 'unknown' })).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'CustomFilterResource' })

export type CustomFilterResource = typeof CustomFilterResourceSchema.infer

export const CustomFormatBulkResourceSchema = type({
  'ids?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647')
      .array()
      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  ).or('null'),
  'includeCustomFormatWhenRenaming?': 'boolean | null',
  '+': 'reject',
}).configure({ ref: 'CustomFormatBulkResource' })

export type CustomFormatBulkResource = typeof CustomFormatBulkResourceSchema.infer

export const DatabaseTypeSchema = type("'sqLite' | 'postgreSQL'").configure({ ref: 'DatabaseType' })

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
}).configure({ ref: 'DelayProfileResource' })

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
}).configure({ ref: 'DiskSpaceResource' })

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
}).configure({ ref: 'DownloadClientBulkResource' })

export type DownloadClientBulkResource = typeof DownloadClientBulkResourceSchema.infer

export const DownloadClientConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'downloadClientWorkingFolders?': 'string | null',
  'enableCompletedDownloadHandling?': 'boolean',
  'autoRedownloadFailed?': 'boolean',
  'autoRedownloadFailedFromInteractiveSearch?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'DownloadClientConfigResource' })

export type DownloadClientConfigResource = typeof DownloadClientConfigResourceSchema.infer

export const ProviderMessageTypeSchema = type("'info' | 'warning' | 'error'").configure({
  ref: 'ProviderMessageType',
})

export type ProviderMessageType = typeof ProviderMessageTypeSchema.infer

export const ProviderMessageSchema = type({
  'message?': 'string | null',
  'type?': ProviderMessageTypeSchema,
  '+': 'reject',
}).configure({ ref: 'ProviderMessage' })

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
})
  .export()
  .DownloadClientResourceSchema.configure({ ref: 'DownloadClientResource' })

export type DownloadClientResource = typeof DownloadClientResourceSchema.infer

export const EntityHistoryEventTypeSchema = type(
  "'unknown' | 'grabbed' | 'artistFolderImported' | 'trackFileImported' | 'downloadFailed' | 'trackFileDeleted' | 'trackFileRenamed' | 'albumImportIncomplete' | 'downloadImported' | 'trackFileRetagged' | 'downloadIgnored'",
).configure({ ref: 'EntityHistoryEventType' })

export type EntityHistoryEventType = typeof EntityHistoryEventTypeSchema.infer

export const FileDateTypeSchema = type("'none' | 'albumReleaseDate'").configure({
  ref: 'FileDateType',
})

export type FileDateType = typeof FileDateTypeSchema.infer

export const HealthCheckResultSchema = type("'ok' | 'notice' | 'warning' | 'error'").configure({
  ref: 'HealthCheckResult',
})

export type HealthCheckResult = typeof HealthCheckResultSchema.infer

export const HealthResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'source?': 'string | null',
  'type?': HealthCheckResultSchema,
  'message?': 'string | null',
  'wikiUrl?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'HealthResource' })

export type HealthResource = typeof HealthResourceSchema.infer

export const MediaInfoResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'audioChannels?': 'number',
  'audioBitRate?': 'string | null',
  'audioCodec?': 'string | null',
  'audioBits?': 'string | null',
  'audioSampleRate?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'MediaInfoResource' })

export type MediaInfoResource = typeof MediaInfoResourceSchema.infer

export const IsoCountrySchema = type({
  'twoLetterCode?': 'string | null',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'IsoCountry' })

export type IsoCountry = typeof IsoCountrySchema.infer

export const MediaInfoModelSchema = type({
  'audioFormat?': 'string | null',
  'audioBitrate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'audioChannels?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'audioBits?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'audioSampleRate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'MediaInfoModel' })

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
}).configure({ ref: 'ParsedTrackInfo' })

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
}).configure({ ref: 'TrackFileResource' })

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
}).configure({ ref: 'TrackResource' })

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
}).configure({ ref: 'HistoryResource' })

export type HistoryResource = typeof HistoryResourceSchema.infer

export const HistoryResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(HistoryResourceSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'HistoryResourcePagingResource' })

export type HistoryResourcePagingResource = typeof HistoryResourcePagingResourceSchema.infer

export const UpdateMechanismSchema = type(
  "'builtIn' | 'script' | 'external' | 'apt' | 'docker'",
).configure({ ref: 'UpdateMechanism' })

export type UpdateMechanism = typeof UpdateMechanismSchema.infer

export const ProxyTypeSchema = type("'http' | 'socks4' | 'socks5'").configure({ ref: 'ProxyType' })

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
}).configure({ ref: 'HostConfigResource' })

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
}).configure({ ref: 'ImportListBulkResource' })

export type ImportListBulkResource = typeof ImportListBulkResourceSchema.infer

export const ImportListExclusionResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'foreignId?': 'string | null',
  'artistName?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ImportListExclusionResource' })

export type ImportListExclusionResource = typeof ImportListExclusionResourceSchema.infer

export const ImportListMonitorTypeSchema = type(
  "'none' | 'specificAlbum' | 'entireArtist'",
).configure({ ref: 'ImportListMonitorType' })

export type ImportListMonitorType = typeof ImportListMonitorTypeSchema.infer

export const ImportListTypeSchema = type(
  "'program' | 'spotify' | 'lastFm' | 'other' | 'advanced'",
).configure({ ref: 'ImportListType' })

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
})
  .export()
  .ImportListResourceSchema.configure({ ref: 'ImportListResource' })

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
}).configure({ ref: 'IndexerBulkResource' })

export type IndexerBulkResource = typeof IndexerBulkResourceSchema.infer

export const IndexerConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'minimumAge?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'maximumSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'retention?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rssSyncInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'IndexerConfigResource' })

export type IndexerConfigResource = typeof IndexerConfigResourceSchema.infer

export const IndexerFlagResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'nameLower?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'IndexerFlagResource' })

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
})
  .export()
  .IndexerResourceSchema.configure({ ref: 'IndexerResource' })

export type IndexerResource = typeof IndexerResourceSchema.infer

export const LanguageResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'nameLower?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'LanguageResource' })

export type LanguageResource = typeof LanguageResourceSchema.infer

export const LocalizationResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'strings?': type(type({ '[string]': 'string | null' })).or('null'),
  '+': 'reject',
}).configure({ ref: 'LocalizationResource' })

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
}).configure({ ref: 'LogFileResource' })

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
}).configure({ ref: 'LogResource' })

export type LogResource = typeof LogResourceSchema.infer

export const LogResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(LogResourceSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'LogResourcePagingResource' })

export type LogResourcePagingResource = typeof LogResourcePagingResourceSchema.infer

export const RejectionTypeSchema = type("'permanent' | 'temporary'").configure({
  ref: 'RejectionType',
})

export type RejectionType = typeof RejectionTypeSchema.infer

export const RejectionSchema = type({
  'reason?': 'string | null',
  'type?': RejectionTypeSchema,
  '+': 'reject',
}).configure({ ref: 'Rejection' })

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
}).configure({ ref: 'ManualImportResource' })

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
}).configure({ ref: 'ManualImportUpdateResource' })

export type ManualImportUpdateResource = typeof ManualImportUpdateResourceSchema.infer

export const ProperDownloadTypesSchema = type(
  "'preferAndUpgrade' | 'doNotUpgrade' | 'doNotPrefer'",
).configure({ ref: 'ProperDownloadTypes' })

export type ProperDownloadTypes = typeof ProperDownloadTypesSchema.infer

export const RescanAfterRefreshTypeSchema = type("'always' | 'afterManual' | 'never'").configure({
  ref: 'RescanAfterRefreshType',
})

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
}).configure({ ref: 'MediaManagementConfigResource' })

export type MediaManagementConfigResource = typeof MediaManagementConfigResourceSchema.infer

export const PrimaryAlbumTypeSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'PrimaryAlbumType' })

export type PrimaryAlbumType = typeof PrimaryAlbumTypeSchema.infer

export const ProfilePrimaryAlbumTypeItemResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'albumType?': PrimaryAlbumTypeSchema,
  'allowed?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'ProfilePrimaryAlbumTypeItemResource' })

export type ProfilePrimaryAlbumTypeItemResource =
  typeof ProfilePrimaryAlbumTypeItemResourceSchema.infer

export const SecondaryAlbumTypeSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'SecondaryAlbumType' })

export type SecondaryAlbumType = typeof SecondaryAlbumTypeSchema.infer

export const ProfileSecondaryAlbumTypeItemResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'albumType?': SecondaryAlbumTypeSchema,
  'allowed?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'ProfileSecondaryAlbumTypeItemResource' })

export type ProfileSecondaryAlbumTypeItemResource =
  typeof ProfileSecondaryAlbumTypeItemResourceSchema.infer

export const ReleaseStatusSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'ReleaseStatus' })

export type ReleaseStatus = typeof ReleaseStatusSchema.infer

export const ProfileReleaseStatusItemResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'releaseStatus?': ReleaseStatusSchema,
  'allowed?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'ProfileReleaseStatusItemResource' })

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
}).configure({ ref: 'MetadataProfileResource' })

export type MetadataProfileResource = typeof MetadataProfileResourceSchema.infer

export const WriteAudioTagsTypeSchema = type("'no' | 'newFiles' | 'allFiles' | 'sync'").configure({
  ref: 'WriteAudioTagsType',
})

export type WriteAudioTagsType = typeof WriteAudioTagsTypeSchema.infer

export const MetadataProviderConfigResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'metadataSource?': 'string | null',
  'writeAudioTags?': WriteAudioTagsTypeSchema,
  'scrubAudioTags?': 'boolean',
  'embedCoverArt?': 'boolean',
  '+': 'reject',
}).configure({ ref: 'MetadataProviderConfigResource' })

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
})
  .export()
  .MetadataResourceSchema.configure({ ref: 'MetadataResource' })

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
}).configure({ ref: 'NamingConfigResource' })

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
})
  .export()
  .NotificationResourceSchema.configure({ ref: 'NotificationResource' })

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
}).configure({ ref: 'ParsedAlbumInfo' })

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
}).configure({ ref: 'ParseResource' })

export type ParseResource = typeof ParseResourceSchema.infer

export const PingResourceSchema = type({ 'status?': 'string | null', '+': 'reject' }).configure({
  ref: 'PingResource',
})

export type PingResource = typeof PingResourceSchema.infer

export const ProfileFormatItemResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'format?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'name?': 'string | null',
  'score?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'ProfileFormatItemResource' })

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
}).configure({ ref: 'QualityDefinitionResource' })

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
})
  .export()
  .QualityProfileQualityItemResourceSchema.configure({ ref: 'QualityProfileQualityItemResource' })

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
}).configure({ ref: 'QualityProfileResource' })

export type QualityProfileResource = typeof QualityProfileResourceSchema.infer

export const QueueBulkResourceSchema = type({
  'ids?': type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array()).or(
    'null',
  ),
  '+': 'reject',
}).configure({ ref: 'QueueBulkResource' })

export type QueueBulkResource = typeof QueueBulkResourceSchema.infer

export const TrackedDownloadStatusSchema = type("'ok' | 'warning' | 'error'").configure({
  ref: 'TrackedDownloadStatus',
})

export type TrackedDownloadStatus = typeof TrackedDownloadStatusSchema.infer

export const TrackedDownloadStateSchema = type(
  "'downloading' | 'downloadFailed' | 'downloadFailedPending' | 'importBlocked' | 'importPending' | 'importing' | 'importFailed' | 'imported' | 'ignored'",
).configure({ ref: 'TrackedDownloadState' })

export type TrackedDownloadState = typeof TrackedDownloadStateSchema.infer

export const TrackedDownloadStatusMessageSchema = type({
  'title?': 'string | null',
  'messages?': 'string[] | null',
  '+': 'reject',
}).configure({ ref: 'TrackedDownloadStatusMessage' })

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
}).configure({ ref: 'QueueResource' })

export type QueueResource = typeof QueueResourceSchema.infer

export const QueueResourcePagingResourceSchema = type({
  'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'sortKey?': 'string | null',
  'sortDirection?': SortDirectionSchema,
  'totalRecords?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'records?': type(type(QueueResourceSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'QueueResourcePagingResource' })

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
}).configure({ ref: 'QueueStatusResource' })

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
}).configure({ ref: 'ReleaseProfileResource' })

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
}).configure({ ref: 'ReleaseResource' })

export type ReleaseResource = typeof ReleaseResourceSchema.infer

export const RemotePathMappingResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'host?': 'string | null',
  'remotePath?': 'string | null',
  'localPath?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'RemotePathMappingResource' })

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
}).configure({ ref: 'RenameTrackResource' })

export type RenameTrackResource = typeof RenameTrackResourceSchema.infer

export const TagDifferenceSchema = type({
  'field?': 'string | null',
  'oldValue?': 'string | null',
  'newValue?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'TagDifference' })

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
}).configure({ ref: 'RetagTrackResource' })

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
}).configure({ ref: 'RootFolderResource' })

export type RootFolderResource = typeof RootFolderResourceSchema.infer

export const RuntimeModeSchema = type("'console' | 'service' | 'tray'").configure({
  ref: 'RuntimeMode',
})

export type RuntimeMode = typeof RuntimeModeSchema.infer

export const SearchResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'foreignId?': 'string | null',
  'artist?': ArtistResourceSchema,
  'album?': AlbumResourceSchema,
  '+': 'reject',
}).configure({ ref: 'SearchResource' })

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
}).configure({ ref: 'SystemResource' })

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
}).configure({ ref: 'TagDetailsResource' })

export type TagDetailsResource = typeof TagDetailsResourceSchema.infer

export const TagResourceSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'label?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'TagResource' })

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
}).configure({ ref: 'TaskResource' })

export type TaskResource = typeof TaskResourceSchema.infer

export const TrackFileListResourceSchema = type({
  'trackFileIds?': type(
    type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
  ).or('null'),
  'quality?': QualityModelSchema,
  'sceneName?': 'string | null',
  'releaseGroup?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'TrackFileListResource' })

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
}).configure({ ref: 'UiConfigResource' })

export type UiConfigResource = typeof UiConfigResourceSchema.infer

export const UpdateChangesSchema = type({
  'new?': 'string[] | null',
  'fixed?': 'string[] | null',
  '+': 'reject',
}).configure({ ref: 'UpdateChanges' })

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
}).configure({ ref: 'UpdateResource' })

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
