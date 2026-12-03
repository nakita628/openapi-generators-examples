import { Type, type Static } from 'typebox'

export const AlbumAddTypeSchema = Type.Union([Type.Literal('automatic'), Type.Literal('manual')], {
  ref: 'AlbumAddType',
})

export type AlbumAddType = Static<typeof AlbumAddTypeSchema>

export const AddAlbumOptionsSchema = Type.Object(
  { addType: Type.Optional(AlbumAddTypeSchema), searchForNewAlbum: Type.Optional(Type.Boolean()) },
  { ref: 'AddAlbumOptions', additionalProperties: false },
)

export type AddAlbumOptions = Static<typeof AddAlbumOptionsSchema>

export const MonitorTypesSchema = Type.Union(
  [
    Type.Literal('all'),
    Type.Literal('future'),
    Type.Literal('missing'),
    Type.Literal('existing'),
    Type.Literal('latest'),
    Type.Literal('first'),
    Type.Literal('none'),
    Type.Literal('unknown'),
  ],
  { ref: 'MonitorTypes' },
)

export type MonitorTypes = Static<typeof MonitorTypesSchema>

export const AddArtistOptionsSchema = Type.Object(
  {
    monitor: Type.Optional(MonitorTypesSchema),
    albumsToMonitor: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    monitored: Type.Optional(Type.Boolean()),
    searchForMissingAlbums: Type.Optional(Type.Boolean()),
  },
  { ref: 'AddArtistOptions', additionalProperties: false },
)

export type AddArtistOptions = Static<typeof AddArtistOptionsSchema>

export const MediumResourceSchema = Type.Object(
  {
    mediumNumber: Type.Optional(Type.Integer()),
    mediumName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    mediumFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MediumResource', additionalProperties: false },
)

export type MediumResource = Static<typeof MediumResourceSchema>

export const AlbumReleaseResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    albumId: Type.Optional(Type.Integer()),
    foreignReleaseId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    duration: Type.Optional(Type.Integer()),
    trackCount: Type.Optional(Type.Integer()),
    media: Type.Optional(Type.Union([Type.Array(MediumResourceSchema), Type.Null()])),
    mediumCount: Type.Optional(Type.Integer({ readOnly: true })),
    disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    country: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    label: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    format: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    monitored: Type.Optional(Type.Boolean()),
  },
  { ref: 'AlbumReleaseResource', additionalProperties: false },
)

export type AlbumReleaseResource = Static<typeof AlbumReleaseResourceSchema>

export const RatingsSchema = Type.Object(
  { votes: Type.Optional(Type.Integer()), value: Type.Optional(Type.Number()) },
  { ref: 'Ratings', additionalProperties: false },
)

export type Ratings = Static<typeof RatingsSchema>

export const ArtistStatusTypeSchema = Type.Union(
  [Type.Literal('continuing'), Type.Literal('ended'), Type.Literal('deleted')],
  { ref: 'ArtistStatusType' },
)

export type ArtistStatusType = Static<typeof ArtistStatusTypeSchema>

export const LinksSchema = Type.Object(
  {
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Links', additionalProperties: false },
)

export type Links = Static<typeof LinksSchema>

export const MediaCoverTypesSchema = Type.Union(
  [
    Type.Literal('unknown'),
    Type.Literal('poster'),
    Type.Literal('banner'),
    Type.Literal('fanart'),
    Type.Literal('screenshot'),
    Type.Literal('headshot'),
    Type.Literal('cover'),
    Type.Literal('disc'),
    Type.Literal('logo'),
    Type.Literal('clearlogo'),
  ],
  { ref: 'MediaCoverTypes' },
)

export type MediaCoverTypes = Static<typeof MediaCoverTypesSchema>

export const MediaCoverSchema = Type.Object(
  {
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    coverType: Type.Optional(MediaCoverTypesSchema),
    extension: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    remoteUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MediaCover', additionalProperties: false },
)

export type MediaCover = Static<typeof MediaCoverSchema>

export const MemberSchema = Type.Object(
  {
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    instrument: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
  },
  { ref: 'Member', additionalProperties: false },
)

export type Member = Static<typeof MemberSchema>

export const NewItemMonitorTypesSchema = Type.Union(
  [Type.Literal('all'), Type.Literal('none'), Type.Literal('new')],
  { ref: 'NewItemMonitorTypes' },
)

export type NewItemMonitorTypes = Static<typeof NewItemMonitorTypesSchema>

export const ArtistStatisticsResourceSchema = Type.Object(
  {
    albumCount: Type.Optional(Type.Integer()),
    trackFileCount: Type.Optional(Type.Integer()),
    trackCount: Type.Optional(Type.Integer()),
    totalTrackCount: Type.Optional(Type.Integer()),
    sizeOnDisk: Type.Optional(Type.Integer()),
    percentOfTracks: Type.Optional(Type.Number({ readOnly: true })),
  },
  { ref: 'ArtistStatisticsResource', additionalProperties: false },
)

export type ArtistStatisticsResource = Static<typeof ArtistStatisticsResourceSchema>

export const AlbumStatisticsResourceSchema = Type.Object(
  {
    trackFileCount: Type.Optional(Type.Integer()),
    trackCount: Type.Optional(Type.Integer()),
    totalTrackCount: Type.Optional(Type.Integer()),
    sizeOnDisk: Type.Optional(Type.Integer()),
    percentOfTracks: Type.Optional(Type.Number({ readOnly: true })),
  },
  { ref: 'AlbumStatisticsResource', additionalProperties: false },
)

export type AlbumStatisticsResource = Static<typeof AlbumStatisticsResourceSchema>

export const AlbumResourceSchema = Type.Cyclic(
  {
    ArtistResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        status: Type.Optional(ArtistStatusTypeSchema),
        ended: Type.Optional(Type.Boolean({ readOnly: true })),
        artistName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignArtistId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        mbId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        tadbId: Type.Optional(Type.Integer()),
        discogsId: Type.Optional(Type.Integer()),
        allMusicId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        artistType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        nextAlbum: Type.Optional(Type.Ref('AlbumResourceSchema')),
        lastAlbum: Type.Optional(Type.Ref('AlbumResourceSchema')),
        images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
        members: Type.Optional(Type.Union([Type.Array(MemberSchema), Type.Null()])),
        remotePoster: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        qualityProfileId: Type.Optional(Type.Integer()),
        metadataProfileId: Type.Optional(Type.Integer()),
        monitored: Type.Optional(Type.Boolean()),
        monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
        rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        folder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        cleanName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        tags: Type.Optional(
          Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
        ),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        addOptions: Type.Optional(AddArtistOptionsSchema),
        ratings: Type.Optional(RatingsSchema),
        statistics: Type.Optional(ArtistStatisticsResourceSchema),
      },
      { additionalProperties: false },
    ),
    AlbumResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        artistId: Type.Optional(Type.Integer()),
        foreignAlbumId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        anyReleaseOk: Type.Optional(Type.Boolean()),
        profileId: Type.Optional(Type.Integer()),
        duration: Type.Optional(Type.Integer()),
        albumType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        secondaryTypes: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        mediumCount: Type.Optional(Type.Integer({ readOnly: true })),
        ratings: Type.Optional(RatingsSchema),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        releases: Type.Optional(Type.Union([Type.Array(AlbumReleaseResourceSchema), Type.Null()])),
        genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        media: Type.Optional(Type.Union([Type.Array(MediumResourceSchema), Type.Null()])),
        artist: Type.Optional(Type.Ref('ArtistResourceSchema')),
        images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        lastSearchTime: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        statistics: Type.Optional(AlbumStatisticsResourceSchema),
        addOptions: Type.Optional(AddAlbumOptionsSchema),
        remoteCover: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  'AlbumResourceSchema',
  { ref: 'AlbumResource' },
)

export type AlbumResource = Static<typeof AlbumResourceSchema>

export const ArtistResourceSchema = Type.Cyclic(
  {
    AlbumResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        artistId: Type.Optional(Type.Integer()),
        foreignAlbumId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitored: Type.Optional(Type.Boolean()),
        anyReleaseOk: Type.Optional(Type.Boolean()),
        profileId: Type.Optional(Type.Integer()),
        duration: Type.Optional(Type.Integer()),
        albumType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        secondaryTypes: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        mediumCount: Type.Optional(Type.Integer({ readOnly: true })),
        ratings: Type.Optional(RatingsSchema),
        releaseDate: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
        releases: Type.Optional(Type.Union([Type.Array(AlbumReleaseResourceSchema), Type.Null()])),
        genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        media: Type.Optional(Type.Union([Type.Array(MediumResourceSchema), Type.Null()])),
        artist: Type.Optional(Type.Ref('ArtistResourceSchema')),
        images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        lastSearchTime: Type.Optional(
          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
        ),
        statistics: Type.Optional(AlbumStatisticsResourceSchema),
        addOptions: Type.Optional(AddAlbumOptionsSchema),
        remoteCover: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
    ArtistResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        status: Type.Optional(ArtistStatusTypeSchema),
        ended: Type.Optional(Type.Boolean({ readOnly: true })),
        artistName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        foreignArtistId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        mbId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        tadbId: Type.Optional(Type.Integer()),
        discogsId: Type.Optional(Type.Integer()),
        allMusicId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        overview: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        artistType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        links: Type.Optional(Type.Union([Type.Array(LinksSchema), Type.Null()])),
        nextAlbum: Type.Optional(Type.Ref('AlbumResourceSchema')),
        lastAlbum: Type.Optional(Type.Ref('AlbumResourceSchema')),
        images: Type.Optional(Type.Union([Type.Array(MediaCoverSchema), Type.Null()])),
        members: Type.Optional(Type.Union([Type.Array(MemberSchema), Type.Null()])),
        remotePoster: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        qualityProfileId: Type.Optional(Type.Integer()),
        metadataProfileId: Type.Optional(Type.Integer()),
        monitored: Type.Optional(Type.Boolean()),
        monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
        rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        folder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        genres: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
        cleanName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sortName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        tags: Type.Optional(
          Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
        ),
        added: Type.Optional(Type.String({ format: 'date-time' })),
        addOptions: Type.Optional(AddArtistOptionsSchema),
        ratings: Type.Optional(RatingsSchema),
        statistics: Type.Optional(ArtistStatisticsResourceSchema),
      },
      { additionalProperties: false },
    ),
  },
  'ArtistResourceSchema',
  { ref: 'ArtistResource' },
)

export type ArtistResource = Static<typeof ArtistResourceSchema>

export const SortDirectionSchema = Type.Union(
  [Type.Literal('default'), Type.Literal('ascending'), Type.Literal('descending')],
  { ref: 'SortDirection' },
)

export type SortDirection = Static<typeof SortDirectionSchema>

export const AlbumResourcePagingResourceSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    pageSize: Type.Optional(Type.Integer()),
    sortKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortDirection: Type.Optional(SortDirectionSchema),
    totalRecords: Type.Optional(Type.Integer()),
    records: Type.Optional(Type.Union([Type.Array(AlbumResourceSchema), Type.Null()])),
  },
  { ref: 'AlbumResourcePagingResource', additionalProperties: false },
)

export type AlbumResourcePagingResource = Static<typeof AlbumResourcePagingResourceSchema>

export const AlbumStudioArtistResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    monitored: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    albums: Type.Optional(Type.Union([Type.Array(AlbumResourceSchema), Type.Null()])),
  },
  { ref: 'AlbumStudioArtistResource', additionalProperties: false },
)

export type AlbumStudioArtistResource = Static<typeof AlbumStudioArtistResourceSchema>

export const MonitoringOptionsSchema = Type.Object(
  {
    monitor: Type.Optional(MonitorTypesSchema),
    albumsToMonitor: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    monitored: Type.Optional(Type.Boolean()),
  },
  { ref: 'MonitoringOptions', additionalProperties: false },
)

export type MonitoringOptions = Static<typeof MonitoringOptionsSchema>

export const AlbumStudioResourceSchema = Type.Object(
  {
    artist: Type.Optional(Type.Union([Type.Array(AlbumStudioArtistResourceSchema), Type.Null()])),
    monitoringOptions: Type.Optional(MonitoringOptionsSchema),
    monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
  },
  { ref: 'AlbumStudioResource', additionalProperties: false },
)

export type AlbumStudioResource = Static<typeof AlbumStudioResourceSchema>

export const AlbumsMonitoredResourceSchema = Type.Object(
  {
    albumIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    monitored: Type.Optional(Type.Boolean()),
  },
  { ref: 'AlbumsMonitoredResource', additionalProperties: false },
)

export type AlbumsMonitoredResource = Static<typeof AlbumsMonitoredResourceSchema>

export const AllowFingerprintingSchema = Type.Union(
  [Type.Literal('never'), Type.Literal('newFiles'), Type.Literal('allFiles')],
  { ref: 'AllowFingerprinting' },
)

export type AllowFingerprinting = Static<typeof AllowFingerprintingSchema>

export const ApplyTagsSchema = Type.Union(
  [Type.Literal('add'), Type.Literal('remove'), Type.Literal('replace')],
  { ref: 'ApplyTags' },
)

export type ApplyTags = Static<typeof ApplyTagsSchema>

export const ArtistEditorResourceSchema = Type.Object(
  {
    artistIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    monitored: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
    qualityProfileId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    metadataProfileId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    applyTags: Type.Optional(ApplyTagsSchema),
    moveFiles: Type.Optional(Type.Boolean()),
    deleteFiles: Type.Optional(Type.Boolean()),
    addImportListExclusion: Type.Optional(Type.Boolean()),
  },
  { ref: 'ArtistEditorResource', additionalProperties: false },
)

export type ArtistEditorResource = Static<typeof ArtistEditorResourceSchema>

export const ArtistTitleInfoSchema = Type.Object(
  {
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    titleWithoutYear: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    year: Type.Optional(Type.Integer()),
  },
  { ref: 'ArtistTitleInfo', additionalProperties: false },
)

export type ArtistTitleInfo = Static<typeof ArtistTitleInfoSchema>

export const AuthenticationRequiredTypeSchema = Type.Union(
  [Type.Literal('enabled'), Type.Literal('disabledForLocalAddresses')],
  { ref: 'AuthenticationRequiredType' },
)

export type AuthenticationRequiredType = Static<typeof AuthenticationRequiredTypeSchema>

export const AuthenticationTypeSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('basic'), Type.Literal('forms'), Type.Literal('external')],
  { ref: 'AuthenticationType' },
)

export type AuthenticationType = Static<typeof AuthenticationTypeSchema>

export const SelectOptionSchema = Type.Object(
  {
    value: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    order: Type.Optional(Type.Integer()),
    hint: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SelectOption', additionalProperties: false },
)

export type SelectOption = Static<typeof SelectOptionSchema>

export const PrivacyLevelSchema = Type.Union(
  [
    Type.Literal('normal'),
    Type.Literal('password'),
    Type.Literal('apiKey'),
    Type.Literal('userName'),
  ],
  { ref: 'PrivacyLevel' },
)

export type PrivacyLevel = Static<typeof PrivacyLevelSchema>

export const FieldSchema = Type.Object(
  {
    order: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    unit: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    helpText: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    helpTextWarning: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    helpLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    value: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    advanced: Type.Optional(Type.Boolean()),
    selectOptions: Type.Optional(Type.Union([Type.Array(SelectOptionSchema), Type.Null()])),
    selectOptionsProviderAction: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    section: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    hidden: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    privacy: Type.Optional(PrivacyLevelSchema),
    placeholder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isFloat: Type.Optional(Type.Boolean()),
  },
  { ref: 'Field', additionalProperties: false },
)

export type Field = Static<typeof FieldSchema>

export const AutoTaggingSpecificationSchemaSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    implementation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    implementationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    negate: Type.Optional(Type.Boolean()),
    required: Type.Optional(Type.Boolean()),
    fields: Type.Optional(Type.Union([Type.Array(FieldSchema), Type.Null()])),
  },
  { ref: 'AutoTaggingSpecificationSchema', additionalProperties: false },
)

export type AutoTaggingSpecificationSchema = Static<typeof AutoTaggingSpecificationSchemaSchema>

export const AutoTaggingResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    removeTagsAutomatically: Type.Optional(Type.Boolean()),
    tags: Type.Optional(
      Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
    ),
    specifications: Type.Optional(
      Type.Union([Type.Array(AutoTaggingSpecificationSchemaSchema), Type.Null()]),
    ),
  },
  { ref: 'AutoTaggingResource', additionalProperties: false },
)

export type AutoTaggingResource = Static<typeof AutoTaggingResourceSchema>

export const BackupTypeSchema = Type.Union(
  [Type.Literal('scheduled'), Type.Literal('manual'), Type.Literal('update')],
  { ref: 'BackupType' },
)

export type BackupType = Static<typeof BackupTypeSchema>

export const BackupResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(BackupTypeSchema),
    size: Type.Optional(Type.Integer()),
    time: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'BackupResource', additionalProperties: false },
)

export type BackupResource = Static<typeof BackupResourceSchema>

export const BlocklistBulkResourceSchema = Type.Object(
  { ids: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])) },
  { ref: 'BlocklistBulkResource', additionalProperties: false },
)

export type BlocklistBulkResource = Static<typeof BlocklistBulkResourceSchema>

export const QualitySchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Quality', additionalProperties: false },
)

export type Quality = Static<typeof QualitySchema>

export const RevisionSchema = Type.Object(
  {
    version: Type.Optional(Type.Integer()),
    real: Type.Optional(Type.Integer()),
    isRepack: Type.Optional(Type.Boolean()),
  },
  { ref: 'Revision', additionalProperties: false },
)

export type Revision = Static<typeof RevisionSchema>

export const QualityModelSchema = Type.Object(
  { quality: Type.Optional(QualitySchema), revision: Type.Optional(RevisionSchema) },
  { ref: 'QualityModel', additionalProperties: false },
)

export type QualityModel = Static<typeof QualityModelSchema>

export const CustomFormatSpecificationSchemaSchema = Type.Cyclic(
  {
    CustomFormatSpecificationSchemaSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        implementation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        implementationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        infoLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        negate: Type.Optional(Type.Boolean()),
        required: Type.Optional(Type.Boolean()),
        fields: Type.Optional(Type.Union([Type.Array(FieldSchema), Type.Null()])),
        presets: Type.Optional(
          Type.Union([Type.Array(Type.Ref('CustomFormatSpecificationSchemaSchema')), Type.Null()]),
        ),
      },
      { additionalProperties: false },
    ),
  },
  'CustomFormatSpecificationSchemaSchema',
  { ref: 'CustomFormatSpecificationSchema' },
)

export type CustomFormatSpecificationSchema = Static<typeof CustomFormatSpecificationSchemaSchema>

export const CustomFormatResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    includeCustomFormatWhenRenaming: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    specifications: Type.Optional(
      Type.Union([Type.Array(CustomFormatSpecificationSchemaSchema), Type.Null()]),
    ),
  },
  { ref: 'CustomFormatResource', additionalProperties: false },
)

export type CustomFormatResource = Static<typeof CustomFormatResourceSchema>

export const DownloadProtocolSchema = Type.Union(
  [Type.Literal('unknown'), Type.Literal('usenet'), Type.Literal('torrent')],
  { ref: 'DownloadProtocol' },
)

export type DownloadProtocol = Static<typeof DownloadProtocolSchema>

export const BlocklistResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    artistId: Type.Optional(Type.Integer()),
    albumIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    sourceTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    date: Type.Optional(Type.String({ format: 'date-time' })),
    protocol: Type.Optional(DownloadProtocolSchema),
    indexer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    artist: Type.Optional(ArtistResourceSchema),
  },
  { ref: 'BlocklistResource', additionalProperties: false },
)

export type BlocklistResource = Static<typeof BlocklistResourceSchema>

export const BlocklistResourcePagingResourceSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    pageSize: Type.Optional(Type.Integer()),
    sortKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortDirection: Type.Optional(SortDirectionSchema),
    totalRecords: Type.Optional(Type.Integer()),
    records: Type.Optional(Type.Union([Type.Array(BlocklistResourceSchema), Type.Null()])),
  },
  { ref: 'BlocklistResourcePagingResource', additionalProperties: false },
)

export type BlocklistResourcePagingResource = Static<typeof BlocklistResourcePagingResourceSchema>

export const CertificateValidationTypeSchema = Type.Union(
  [Type.Literal('enabled'), Type.Literal('disabledForLocalAddresses'), Type.Literal('disabled')],
  { ref: 'CertificateValidationType' },
)

export type CertificateValidationType = Static<typeof CertificateValidationTypeSchema>

export const CommandTriggerSchema = Type.Union(
  [Type.Literal('unspecified'), Type.Literal('manual'), Type.Literal('scheduled')],
  { ref: 'CommandTrigger' },
)

export type CommandTrigger = Static<typeof CommandTriggerSchema>

export const CommandSchema = Type.Object(
  {
    sendUpdatesToClient: Type.Optional(Type.Boolean()),
    updateScheduledTask: Type.Optional(Type.Boolean({ readOnly: true })),
    completionMessage: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    requiresDiskAccess: Type.Optional(Type.Boolean({ readOnly: true })),
    isExclusive: Type.Optional(Type.Boolean({ readOnly: true })),
    isTypeExclusive: Type.Optional(Type.Boolean({ readOnly: true })),
    isLongRunning: Type.Optional(Type.Boolean({ readOnly: true })),
    name: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    lastExecutionTime: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    lastStartTime: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    trigger: Type.Optional(CommandTriggerSchema),
    suppressMessages: Type.Optional(Type.Boolean()),
    clientUserAgent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'Command', additionalProperties: false },
)

export type Command = Static<typeof CommandSchema>

export const CommandPrioritySchema = Type.Union(
  [Type.Literal('normal'), Type.Literal('high'), Type.Literal('low')],
  { ref: 'CommandPriority' },
)

export type CommandPriority = Static<typeof CommandPrioritySchema>

export const CommandStatusSchema = Type.Union(
  [
    Type.Literal('queued'),
    Type.Literal('started'),
    Type.Literal('completed'),
    Type.Literal('failed'),
    Type.Literal('aborted'),
    Type.Literal('cancelled'),
    Type.Literal('orphaned'),
  ],
  { ref: 'CommandStatus' },
)

export type CommandStatus = Static<typeof CommandStatusSchema>

export const CommandResultSchema = Type.Union(
  [Type.Literal('unknown'), Type.Literal('successful'), Type.Literal('unsuccessful')],
  { ref: 'CommandResult' },
)

export type CommandResult = Static<typeof CommandResultSchema>

export const CommandResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    commandName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    body: Type.Optional(CommandSchema),
    priority: Type.Optional(CommandPrioritySchema),
    status: Type.Optional(CommandStatusSchema),
    result: Type.Optional(CommandResultSchema),
    queued: Type.Optional(Type.String({ format: 'date-time' })),
    started: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    ended: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    duration: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    exception: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    trigger: Type.Optional(CommandTriggerSchema),
    clientUserAgent: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    stateChangeTime: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    sendUpdatesToClient: Type.Optional(Type.Boolean()),
    updateScheduledTask: Type.Optional(Type.Boolean()),
    lastExecutionTime: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
  },
  { ref: 'CommandResource', additionalProperties: false },
)

export type CommandResource = Static<typeof CommandResourceSchema>

export const CustomFilterResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    filters: Type.Optional(
      Type.Union([Type.Array(Type.Record(Type.String(), Type.Any())), Type.Null()]),
    ),
  },
  { ref: 'CustomFilterResource', additionalProperties: false },
)

export type CustomFilterResource = Static<typeof CustomFilterResourceSchema>

export const CustomFormatBulkResourceSchema = Type.Object(
  {
    ids: Type.Optional(
      Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
    ),
    includeCustomFormatWhenRenaming: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'CustomFormatBulkResource', additionalProperties: false },
)

export type CustomFormatBulkResource = Static<typeof CustomFormatBulkResourceSchema>

export const DatabaseTypeSchema = Type.Union([Type.Literal('sqLite'), Type.Literal('postgreSQL')], {
  ref: 'DatabaseType',
})

export type DatabaseType = Static<typeof DatabaseTypeSchema>

export const DelayProfileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    enableUsenet: Type.Optional(Type.Boolean()),
    enableTorrent: Type.Optional(Type.Boolean()),
    preferredProtocol: Type.Optional(DownloadProtocolSchema),
    usenetDelay: Type.Optional(Type.Integer()),
    torrentDelay: Type.Optional(Type.Integer()),
    bypassIfHighestQuality: Type.Optional(Type.Boolean()),
    bypassIfAboveCustomFormatScore: Type.Optional(Type.Boolean()),
    minimumCustomFormatScore: Type.Optional(Type.Integer()),
    order: Type.Optional(Type.Integer()),
    tags: Type.Optional(
      Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
    ),
  },
  { ref: 'DelayProfileResource', additionalProperties: false },
)

export type DelayProfileResource = Static<typeof DelayProfileResourceSchema>

export const DiskSpaceResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    freeSpace: Type.Optional(Type.Integer()),
    totalSpace: Type.Optional(Type.Integer()),
  },
  { ref: 'DiskSpaceResource', additionalProperties: false },
)

export type DiskSpaceResource = Static<typeof DiskSpaceResourceSchema>

export const DownloadClientBulkResourceSchema = Type.Object(
  {
    ids: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    applyTags: Type.Optional(ApplyTagsSchema),
    enable: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    priority: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    removeCompletedDownloads: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    removeFailedDownloads: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'DownloadClientBulkResource', additionalProperties: false },
)

export type DownloadClientBulkResource = Static<typeof DownloadClientBulkResourceSchema>

export const DownloadClientConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    downloadClientWorkingFolders: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    enableCompletedDownloadHandling: Type.Optional(Type.Boolean()),
    autoRedownloadFailed: Type.Optional(Type.Boolean()),
    autoRedownloadFailedFromInteractiveSearch: Type.Optional(Type.Boolean()),
  },
  { ref: 'DownloadClientConfigResource', additionalProperties: false },
)

export type DownloadClientConfigResource = Static<typeof DownloadClientConfigResourceSchema>

export const ProviderMessageTypeSchema = Type.Union(
  [Type.Literal('info'), Type.Literal('warning'), Type.Literal('error')],
  { ref: 'ProviderMessageType' },
)

export type ProviderMessageType = Static<typeof ProviderMessageTypeSchema>

export const ProviderMessageSchema = Type.Object(
  {
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(ProviderMessageTypeSchema),
  },
  { ref: 'ProviderMessage', additionalProperties: false },
)

export type ProviderMessage = Static<typeof ProviderMessageSchema>

export const DownloadClientResourceSchema = Type.Cyclic(
  {
    DownloadClientResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        fields: Type.Optional(Type.Union([Type.Array(FieldSchema), Type.Null()])),
        implementationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        implementation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        configContract: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        infoLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(ProviderMessageSchema),
        tags: Type.Optional(
          Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
        ),
        presets: Type.Optional(
          Type.Union([Type.Array(Type.Ref('DownloadClientResourceSchema')), Type.Null()]),
        ),
        enable: Type.Optional(Type.Boolean()),
        protocol: Type.Optional(DownloadProtocolSchema),
        priority: Type.Optional(Type.Integer()),
        removeCompletedDownloads: Type.Optional(Type.Boolean()),
        removeFailedDownloads: Type.Optional(Type.Boolean()),
      },
      { additionalProperties: false },
    ),
  },
  'DownloadClientResourceSchema',
  { ref: 'DownloadClientResource' },
)

export type DownloadClientResource = Static<typeof DownloadClientResourceSchema>

export const EntityHistoryEventTypeSchema = Type.Union(
  [
    Type.Literal('unknown'),
    Type.Literal('grabbed'),
    Type.Literal('artistFolderImported'),
    Type.Literal('trackFileImported'),
    Type.Literal('downloadFailed'),
    Type.Literal('trackFileDeleted'),
    Type.Literal('trackFileRenamed'),
    Type.Literal('albumImportIncomplete'),
    Type.Literal('downloadImported'),
    Type.Literal('trackFileRetagged'),
    Type.Literal('downloadIgnored'),
  ],
  { ref: 'EntityHistoryEventType' },
)

export type EntityHistoryEventType = Static<typeof EntityHistoryEventTypeSchema>

export const FileDateTypeSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('albumReleaseDate')],
  { ref: 'FileDateType' },
)

export type FileDateType = Static<typeof FileDateTypeSchema>

export const HealthCheckResultSchema = Type.Union(
  [Type.Literal('ok'), Type.Literal('notice'), Type.Literal('warning'), Type.Literal('error')],
  { ref: 'HealthCheckResult' },
)

export type HealthCheckResult = Static<typeof HealthCheckResultSchema>

export const HealthResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    source: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(HealthCheckResultSchema),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    wikiUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'HealthResource', additionalProperties: false },
)

export type HealthResource = Static<typeof HealthResourceSchema>

export const MediaInfoResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    audioChannels: Type.Optional(Type.Number()),
    audioBitRate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    audioCodec: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    audioBits: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    audioSampleRate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MediaInfoResource', additionalProperties: false },
)

export type MediaInfoResource = Static<typeof MediaInfoResourceSchema>

export const IsoCountrySchema = Type.Object(
  {
    twoLetterCode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'IsoCountry', additionalProperties: false },
)

export type IsoCountry = Static<typeof IsoCountrySchema>

export const MediaInfoModelSchema = Type.Object(
  {
    audioFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    audioBitrate: Type.Optional(Type.Integer()),
    audioChannels: Type.Optional(Type.Integer()),
    audioBits: Type.Optional(Type.Integer()),
    audioSampleRate: Type.Optional(Type.Integer()),
  },
  { ref: 'MediaInfoModel', additionalProperties: false },
)

export type MediaInfoModel = Static<typeof MediaInfoModelSchema>

export const ParsedTrackInfoSchema = Type.Object(
  {
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    cleanTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    artistTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    albumTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    artistTitleInfo: Type.Optional(ArtistTitleInfoSchema),
    artistMBId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    albumMBId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseMBId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    recordingMBId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    trackMBId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    discNumber: Type.Optional(Type.Integer()),
    discCount: Type.Optional(Type.Integer()),
    country: Type.Optional(IsoCountrySchema),
    year: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    catalogNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    disambiguation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    duration: Type.Optional(Type.String()),
    quality: Type.Optional(QualityModelSchema),
    mediaInfo: Type.Optional(MediaInfoModelSchema),
    trackNumbers: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ParsedTrackInfo', additionalProperties: false },
)

export type ParsedTrackInfo = Static<typeof ParsedTrackInfoSchema>

export const TrackFileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    artistId: Type.Optional(Type.Integer()),
    albumId: Type.Optional(Type.Integer()),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    size: Type.Optional(Type.Integer()),
    dateAdded: Type.Optional(Type.String({ format: 'date-time' })),
    sceneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    qualityWeight: Type.Optional(Type.Integer()),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    customFormatScore: Type.Optional(Type.Integer()),
    indexerFlags: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    mediaInfo: Type.Optional(MediaInfoResourceSchema),
    qualityCutoffNotMet: Type.Optional(Type.Boolean()),
    audioTags: Type.Optional(ParsedTrackInfoSchema),
  },
  { ref: 'TrackFileResource', additionalProperties: false },
)

export type TrackFileResource = Static<typeof TrackFileResourceSchema>

export const TrackResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    artistId: Type.Optional(Type.Integer()),
    foreignTrackId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    foreignRecordingId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    trackFileId: Type.Optional(Type.Integer()),
    albumId: Type.Optional(Type.Integer()),
    explicit: Type.Optional(Type.Boolean()),
    absoluteTrackNumber: Type.Optional(Type.Integer()),
    trackNumber: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    duration: Type.Optional(Type.Integer()),
    trackFile: Type.Optional(TrackFileResourceSchema),
    mediumNumber: Type.Optional(Type.Integer()),
    hasFile: Type.Optional(Type.Boolean()),
    artist: Type.Optional(ArtistResourceSchema),
    ratings: Type.Optional(RatingsSchema),
  },
  { ref: 'TrackResource', additionalProperties: false },
)

export type TrackResource = Static<typeof TrackResourceSchema>

export const HistoryResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    albumId: Type.Optional(Type.Integer()),
    artistId: Type.Optional(Type.Integer()),
    trackId: Type.Optional(Type.Integer()),
    sourceTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    customFormatScore: Type.Optional(Type.Integer()),
    qualityCutoffNotMet: Type.Optional(Type.Boolean()),
    date: Type.Optional(Type.String({ format: 'date-time' })),
    downloadId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    eventType: Type.Optional(EntityHistoryEventTypeSchema),
    data: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
        Type.Null(),
      ]),
    ),
    album: Type.Optional(AlbumResourceSchema),
    artist: Type.Optional(ArtistResourceSchema),
    track: Type.Optional(TrackResourceSchema),
  },
  { ref: 'HistoryResource', additionalProperties: false },
)

export type HistoryResource = Static<typeof HistoryResourceSchema>

export const HistoryResourcePagingResourceSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    pageSize: Type.Optional(Type.Integer()),
    sortKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortDirection: Type.Optional(SortDirectionSchema),
    totalRecords: Type.Optional(Type.Integer()),
    records: Type.Optional(Type.Union([Type.Array(HistoryResourceSchema), Type.Null()])),
  },
  { ref: 'HistoryResourcePagingResource', additionalProperties: false },
)

export type HistoryResourcePagingResource = Static<typeof HistoryResourcePagingResourceSchema>

export const UpdateMechanismSchema = Type.Union(
  [
    Type.Literal('builtIn'),
    Type.Literal('script'),
    Type.Literal('external'),
    Type.Literal('apt'),
    Type.Literal('docker'),
  ],
  { ref: 'UpdateMechanism' },
)

export type UpdateMechanism = Static<typeof UpdateMechanismSchema>

export const ProxyTypeSchema = Type.Union(
  [Type.Literal('http'), Type.Literal('socks4'), Type.Literal('socks5')],
  { ref: 'ProxyType' },
)

export type ProxyType = Static<typeof ProxyTypeSchema>

export const HostConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    bindAddress: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    port: Type.Optional(Type.Integer()),
    sslPort: Type.Optional(Type.Integer()),
    enableSsl: Type.Optional(Type.Boolean()),
    launchBrowser: Type.Optional(Type.Boolean()),
    authenticationMethod: Type.Optional(AuthenticationTypeSchema),
    authenticationRequired: Type.Optional(AuthenticationRequiredTypeSchema),
    analyticsEnabled: Type.Optional(Type.Boolean()),
    username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    password: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    passwordConfirmation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    logLevel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    logSizeLimit: Type.Optional(Type.Integer()),
    consoleLogLevel: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    branch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    apiKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sslCertPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sslCertPassword: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    urlBase: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    instanceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    applicationUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    updateAutomatically: Type.Optional(Type.Boolean()),
    updateMechanism: Type.Optional(UpdateMechanismSchema),
    updateScriptPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proxyEnabled: Type.Optional(Type.Boolean()),
    proxyType: Type.Optional(ProxyTypeSchema),
    proxyHostname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proxyPort: Type.Optional(Type.Integer()),
    proxyUsername: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proxyPassword: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proxyBypassFilter: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    proxyBypassLocalAddresses: Type.Optional(Type.Boolean()),
    certificateValidation: Type.Optional(CertificateValidationTypeSchema),
    backupFolder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    backupInterval: Type.Optional(Type.Integer()),
    backupRetention: Type.Optional(Type.Integer()),
    trustCgnatIpAddresses: Type.Optional(Type.Boolean()),
  },
  { ref: 'HostConfigResource', additionalProperties: false },
)

export type HostConfigResource = Static<typeof HostConfigResourceSchema>

export const ImportListBulkResourceSchema = Type.Object(
  {
    ids: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    applyTags: Type.Optional(ApplyTagsSchema),
    enableAutomaticAdd: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    qualityProfileId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'ImportListBulkResource', additionalProperties: false },
)

export type ImportListBulkResource = Static<typeof ImportListBulkResourceSchema>

export const ImportListExclusionResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    foreignId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    artistName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ImportListExclusionResource', additionalProperties: false },
)

export type ImportListExclusionResource = Static<typeof ImportListExclusionResourceSchema>

export const ImportListMonitorTypeSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('specificAlbum'), Type.Literal('entireArtist')],
  { ref: 'ImportListMonitorType' },
)

export type ImportListMonitorType = Static<typeof ImportListMonitorTypeSchema>

export const ImportListTypeSchema = Type.Union(
  [
    Type.Literal('program'),
    Type.Literal('spotify'),
    Type.Literal('lastFm'),
    Type.Literal('other'),
    Type.Literal('advanced'),
  ],
  { ref: 'ImportListType' },
)

export type ImportListType = Static<typeof ImportListTypeSchema>

export const ImportListResourceSchema = Type.Cyclic(
  {
    ImportListResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        fields: Type.Optional(Type.Union([Type.Array(FieldSchema), Type.Null()])),
        implementationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        implementation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        configContract: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        infoLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(ProviderMessageSchema),
        tags: Type.Optional(
          Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
        ),
        presets: Type.Optional(
          Type.Union([Type.Array(Type.Ref('ImportListResourceSchema')), Type.Null()]),
        ),
        enableAutomaticAdd: Type.Optional(Type.Boolean()),
        shouldMonitor: Type.Optional(ImportListMonitorTypeSchema),
        shouldMonitorExisting: Type.Optional(Type.Boolean()),
        shouldSearch: Type.Optional(Type.Boolean()),
        rootFolderPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        monitorNewItems: Type.Optional(NewItemMonitorTypesSchema),
        qualityProfileId: Type.Optional(Type.Integer()),
        metadataProfileId: Type.Optional(Type.Integer()),
        listType: Type.Optional(ImportListTypeSchema),
        listOrder: Type.Optional(Type.Integer()),
        minRefreshInterval: Type.Optional(Type.String()),
      },
      { additionalProperties: false },
    ),
  },
  'ImportListResourceSchema',
  { ref: 'ImportListResource' },
)

export type ImportListResource = Static<typeof ImportListResourceSchema>

export const IndexerBulkResourceSchema = Type.Object(
  {
    ids: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    applyTags: Type.Optional(ApplyTagsSchema),
    enableRss: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    enableAutomaticSearch: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    enableInteractiveSearch: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    priority: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'IndexerBulkResource', additionalProperties: false },
)

export type IndexerBulkResource = Static<typeof IndexerBulkResourceSchema>

export const IndexerConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    minimumAge: Type.Optional(Type.Integer()),
    maximumSize: Type.Optional(Type.Integer()),
    retention: Type.Optional(Type.Integer()),
    rssSyncInterval: Type.Optional(Type.Integer()),
  },
  { ref: 'IndexerConfigResource', additionalProperties: false },
)

export type IndexerConfigResource = Static<typeof IndexerConfigResourceSchema>

export const IndexerFlagResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nameLower: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
  },
  { ref: 'IndexerFlagResource', additionalProperties: false },
)

export type IndexerFlagResource = Static<typeof IndexerFlagResourceSchema>

export const IndexerResourceSchema = Type.Cyclic(
  {
    IndexerResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        fields: Type.Optional(Type.Union([Type.Array(FieldSchema), Type.Null()])),
        implementationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        implementation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        configContract: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        infoLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(ProviderMessageSchema),
        tags: Type.Optional(
          Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
        ),
        presets: Type.Optional(
          Type.Union([Type.Array(Type.Ref('IndexerResourceSchema')), Type.Null()]),
        ),
        enableRss: Type.Optional(Type.Boolean()),
        enableAutomaticSearch: Type.Optional(Type.Boolean()),
        enableInteractiveSearch: Type.Optional(Type.Boolean()),
        supportsRss: Type.Optional(Type.Boolean()),
        supportsSearch: Type.Optional(Type.Boolean()),
        protocol: Type.Optional(DownloadProtocolSchema),
        priority: Type.Optional(Type.Integer()),
        downloadClientId: Type.Optional(Type.Integer()),
      },
      { additionalProperties: false },
    ),
  },
  'IndexerResourceSchema',
  { ref: 'IndexerResource' },
)

export type IndexerResource = Static<typeof IndexerResourceSchema>

export const LanguageResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nameLower: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
  },
  { ref: 'LanguageResource', additionalProperties: false },
)

export type LanguageResource = Static<typeof LanguageResourceSchema>

export const LocalizationResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    strings: Type.Optional(
      Type.Union([
        Type.Record(Type.String(), Type.Union([Type.String(), Type.Null()])),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'LocalizationResource', additionalProperties: false },
)

export type LocalizationResource = Static<typeof LocalizationResourceSchema>

export const LogFileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    filename: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastWriteTime: Type.Optional(Type.String({ format: 'date-time' })),
    contentsUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'LogFileResource', additionalProperties: false },
)

export type LogFileResource = Static<typeof LogFileResourceSchema>

export const LogResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    time: Type.Optional(Type.String({ format: 'date-time' })),
    exception: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    exceptionType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    level: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    logger: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    method: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'LogResource', additionalProperties: false },
)

export type LogResource = Static<typeof LogResourceSchema>

export const LogResourcePagingResourceSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    pageSize: Type.Optional(Type.Integer()),
    sortKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortDirection: Type.Optional(SortDirectionSchema),
    totalRecords: Type.Optional(Type.Integer()),
    records: Type.Optional(Type.Union([Type.Array(LogResourceSchema), Type.Null()])),
  },
  { ref: 'LogResourcePagingResource', additionalProperties: false },
)

export type LogResourcePagingResource = Static<typeof LogResourcePagingResourceSchema>

export const RejectionTypeSchema = Type.Union(
  [Type.Literal('permanent'), Type.Literal('temporary')],
  { ref: 'RejectionType' },
)

export type RejectionType = Static<typeof RejectionTypeSchema>

export const RejectionSchema = Type.Object(
  {
    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    type: Type.Optional(RejectionTypeSchema),
  },
  { ref: 'Rejection', additionalProperties: false },
)

export type Rejection = Static<typeof RejectionSchema>

export const ManualImportResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    size: Type.Optional(Type.Integer()),
    artist: Type.Optional(ArtistResourceSchema),
    album: Type.Optional(AlbumResourceSchema),
    albumReleaseId: Type.Optional(Type.Integer()),
    tracks: Type.Optional(Type.Union([Type.Array(TrackResourceSchema), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    qualityWeight: Type.Optional(Type.Integer()),
    downloadId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    indexerFlags: Type.Optional(Type.Integer()),
    rejections: Type.Optional(Type.Union([Type.Array(RejectionSchema), Type.Null()])),
    audioTags: Type.Optional(ParsedTrackInfoSchema),
    additionalFile: Type.Optional(Type.Boolean()),
    replaceExistingFiles: Type.Optional(Type.Boolean()),
    disableReleaseSwitching: Type.Optional(Type.Boolean()),
  },
  { ref: 'ManualImportResource', additionalProperties: false },
)

export type ManualImportResource = Static<typeof ManualImportResourceSchema>

export const ManualImportUpdateResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    artistId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    albumId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    albumReleaseId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    tracks: Type.Optional(Type.Union([Type.Array(TrackResourceSchema), Type.Null()])),
    trackIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    indexerFlags: Type.Optional(Type.Integer()),
    downloadId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    additionalFile: Type.Optional(Type.Boolean()),
    replaceExistingFiles: Type.Optional(Type.Boolean()),
    disableReleaseSwitching: Type.Optional(Type.Boolean()),
    rejections: Type.Optional(Type.Union([Type.Array(RejectionSchema), Type.Null()])),
  },
  { ref: 'ManualImportUpdateResource', additionalProperties: false },
)

export type ManualImportUpdateResource = Static<typeof ManualImportUpdateResourceSchema>

export const ProperDownloadTypesSchema = Type.Union(
  [Type.Literal('preferAndUpgrade'), Type.Literal('doNotUpgrade'), Type.Literal('doNotPrefer')],
  { ref: 'ProperDownloadTypes' },
)

export type ProperDownloadTypes = Static<typeof ProperDownloadTypesSchema>

export const RescanAfterRefreshTypeSchema = Type.Union(
  [Type.Literal('always'), Type.Literal('afterManual'), Type.Literal('never')],
  { ref: 'RescanAfterRefreshType' },
)

export type RescanAfterRefreshType = Static<typeof RescanAfterRefreshTypeSchema>

export const MediaManagementConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    autoUnmonitorPreviouslyDownloadedTracks: Type.Optional(Type.Boolean()),
    recycleBin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    recycleBinCleanupDays: Type.Optional(Type.Integer()),
    downloadPropersAndRepacks: Type.Optional(ProperDownloadTypesSchema),
    createEmptyArtistFolders: Type.Optional(Type.Boolean()),
    deleteEmptyFolders: Type.Optional(Type.Boolean()),
    fileDate: Type.Optional(FileDateTypeSchema),
    watchLibraryForChanges: Type.Optional(Type.Boolean()),
    rescanAfterRefresh: Type.Optional(RescanAfterRefreshTypeSchema),
    allowFingerprinting: Type.Optional(AllowFingerprintingSchema),
    setPermissionsLinux: Type.Optional(Type.Boolean()),
    chmodFolder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    chownGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    skipFreeSpaceCheckWhenImporting: Type.Optional(Type.Boolean()),
    minimumFreeSpaceWhenImporting: Type.Optional(Type.Integer()),
    copyUsingHardlinks: Type.Optional(Type.Boolean()),
    enableMediaInfo: Type.Optional(Type.Boolean()),
    useScriptImport: Type.Optional(Type.Boolean()),
    scriptImportPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    importExtraFiles: Type.Optional(Type.Boolean()),
    extraFileExtensions: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'MediaManagementConfigResource', additionalProperties: false },
)

export type MediaManagementConfigResource = Static<typeof MediaManagementConfigResourceSchema>

export const PrimaryAlbumTypeSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'PrimaryAlbumType', additionalProperties: false },
)

export type PrimaryAlbumType = Static<typeof PrimaryAlbumTypeSchema>

export const ProfilePrimaryAlbumTypeItemResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    albumType: Type.Optional(PrimaryAlbumTypeSchema),
    allowed: Type.Optional(Type.Boolean()),
  },
  { ref: 'ProfilePrimaryAlbumTypeItemResource', additionalProperties: false },
)

export type ProfilePrimaryAlbumTypeItemResource = Static<
  typeof ProfilePrimaryAlbumTypeItemResourceSchema
>

export const SecondaryAlbumTypeSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SecondaryAlbumType', additionalProperties: false },
)

export type SecondaryAlbumType = Static<typeof SecondaryAlbumTypeSchema>

export const ProfileSecondaryAlbumTypeItemResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    albumType: Type.Optional(SecondaryAlbumTypeSchema),
    allowed: Type.Optional(Type.Boolean()),
  },
  { ref: 'ProfileSecondaryAlbumTypeItemResource', additionalProperties: false },
)

export type ProfileSecondaryAlbumTypeItemResource = Static<
  typeof ProfileSecondaryAlbumTypeItemResourceSchema
>

export const ReleaseStatusSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ReleaseStatus', additionalProperties: false },
)

export type ReleaseStatus = Static<typeof ReleaseStatusSchema>

export const ProfileReleaseStatusItemResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    releaseStatus: Type.Optional(ReleaseStatusSchema),
    allowed: Type.Optional(Type.Boolean()),
  },
  { ref: 'ProfileReleaseStatusItemResource', additionalProperties: false },
)

export type ProfileReleaseStatusItemResource = Static<typeof ProfileReleaseStatusItemResourceSchema>

export const MetadataProfileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    primaryAlbumTypes: Type.Optional(
      Type.Union([Type.Array(ProfilePrimaryAlbumTypeItemResourceSchema), Type.Null()]),
    ),
    secondaryAlbumTypes: Type.Optional(
      Type.Union([Type.Array(ProfileSecondaryAlbumTypeItemResourceSchema), Type.Null()]),
    ),
    releaseStatuses: Type.Optional(
      Type.Union([Type.Array(ProfileReleaseStatusItemResourceSchema), Type.Null()]),
    ),
  },
  { ref: 'MetadataProfileResource', additionalProperties: false },
)

export type MetadataProfileResource = Static<typeof MetadataProfileResourceSchema>

export const WriteAudioTagsTypeSchema = Type.Union(
  [Type.Literal('no'), Type.Literal('newFiles'), Type.Literal('allFiles'), Type.Literal('sync')],
  { ref: 'WriteAudioTagsType' },
)

export type WriteAudioTagsType = Static<typeof WriteAudioTagsTypeSchema>

export const MetadataProviderConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    metadataSource: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    writeAudioTags: Type.Optional(WriteAudioTagsTypeSchema),
    scrubAudioTags: Type.Optional(Type.Boolean()),
    embedCoverArt: Type.Optional(Type.Boolean()),
  },
  { ref: 'MetadataProviderConfigResource', additionalProperties: false },
)

export type MetadataProviderConfigResource = Static<typeof MetadataProviderConfigResourceSchema>

export const MetadataResourceSchema = Type.Cyclic(
  {
    MetadataResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        fields: Type.Optional(Type.Union([Type.Array(FieldSchema), Type.Null()])),
        implementationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        implementation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        configContract: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        infoLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(ProviderMessageSchema),
        tags: Type.Optional(
          Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
        ),
        presets: Type.Optional(
          Type.Union([Type.Array(Type.Ref('MetadataResourceSchema')), Type.Null()]),
        ),
        enable: Type.Optional(Type.Boolean()),
      },
      { additionalProperties: false },
    ),
  },
  'MetadataResourceSchema',
  { ref: 'MetadataResource' },
)

export type MetadataResource = Static<typeof MetadataResourceSchema>

export const NamingConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    renameTracks: Type.Optional(Type.Boolean()),
    replaceIllegalCharacters: Type.Optional(Type.Boolean()),
    colonReplacementFormat: Type.Optional(Type.Integer()),
    standardTrackFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    multiDiscTrackFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    artistFolderFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    includeArtistName: Type.Optional(Type.Boolean()),
    includeAlbumTitle: Type.Optional(Type.Boolean()),
    includeQuality: Type.Optional(Type.Boolean()),
    replaceSpaces: Type.Optional(Type.Boolean()),
    separator: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    numberStyle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'NamingConfigResource', additionalProperties: false },
)

export type NamingConfigResource = Static<typeof NamingConfigResourceSchema>

export const NotificationResourceSchema = Type.Cyclic(
  {
    NotificationResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        fields: Type.Optional(Type.Union([Type.Array(FieldSchema), Type.Null()])),
        implementationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        implementation: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        configContract: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        infoLink: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        message: Type.Optional(ProviderMessageSchema),
        tags: Type.Optional(
          Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
        ),
        presets: Type.Optional(
          Type.Union([Type.Array(Type.Ref('NotificationResourceSchema')), Type.Null()]),
        ),
        link: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        onGrab: Type.Optional(Type.Boolean()),
        onReleaseImport: Type.Optional(Type.Boolean()),
        onUpgrade: Type.Optional(Type.Boolean()),
        onRename: Type.Optional(Type.Boolean()),
        onArtistAdd: Type.Optional(Type.Boolean()),
        onArtistDelete: Type.Optional(Type.Boolean()),
        onAlbumDelete: Type.Optional(Type.Boolean()),
        onHealthIssue: Type.Optional(Type.Boolean()),
        onHealthRestored: Type.Optional(Type.Boolean()),
        onDownloadFailure: Type.Optional(Type.Boolean()),
        onImportFailure: Type.Optional(Type.Boolean()),
        onTrackRetag: Type.Optional(Type.Boolean()),
        onApplicationUpdate: Type.Optional(Type.Boolean()),
        supportsOnGrab: Type.Optional(Type.Boolean()),
        supportsOnReleaseImport: Type.Optional(Type.Boolean()),
        supportsOnUpgrade: Type.Optional(Type.Boolean()),
        supportsOnRename: Type.Optional(Type.Boolean()),
        supportsOnArtistAdd: Type.Optional(Type.Boolean()),
        supportsOnArtistDelete: Type.Optional(Type.Boolean()),
        supportsOnAlbumDelete: Type.Optional(Type.Boolean()),
        supportsOnHealthIssue: Type.Optional(Type.Boolean()),
        supportsOnHealthRestored: Type.Optional(Type.Boolean()),
        includeHealthWarnings: Type.Optional(Type.Boolean()),
        supportsOnDownloadFailure: Type.Optional(Type.Boolean()),
        supportsOnImportFailure: Type.Optional(Type.Boolean()),
        supportsOnTrackRetag: Type.Optional(Type.Boolean()),
        supportsOnApplicationUpdate: Type.Optional(Type.Boolean()),
        testCommand: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      },
      { additionalProperties: false },
    ),
  },
  'NotificationResourceSchema',
  { ref: 'NotificationResource' },
)

export type NotificationResource = Static<typeof NotificationResourceSchema>

export const ParsedAlbumInfoSchema = Type.Object(
  {
    releaseTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    albumTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    artistName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    albumType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    artistTitleInfo: Type.Optional(ArtistTitleInfoSchema),
    quality: Type.Optional(QualityModelSchema),
    releaseDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    discography: Type.Optional(Type.Boolean()),
    discographyStart: Type.Optional(Type.Integer()),
    discographyEnd: Type.Optional(Type.Integer()),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ParsedAlbumInfo', additionalProperties: false },
)

export type ParsedAlbumInfo = Static<typeof ParsedAlbumInfoSchema>

export const ParseResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    parsedAlbumInfo: Type.Optional(ParsedAlbumInfoSchema),
    artist: Type.Optional(ArtistResourceSchema),
    albums: Type.Optional(Type.Union([Type.Array(AlbumResourceSchema), Type.Null()])),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    customFormatScore: Type.Optional(Type.Integer()),
  },
  { ref: 'ParseResource', additionalProperties: false },
)

export type ParseResource = Static<typeof ParseResourceSchema>

export const PingResourceSchema = Type.Object(
  { status: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
  { ref: 'PingResource', additionalProperties: false },
)

export type PingResource = Static<typeof PingResourceSchema>

export const ProfileFormatItemResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    format: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    score: Type.Optional(Type.Integer()),
  },
  { ref: 'ProfileFormatItemResource', additionalProperties: false },
)

export type ProfileFormatItemResource = Static<typeof ProfileFormatItemResourceSchema>

export const QualityDefinitionResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    quality: Type.Optional(QualitySchema),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    weight: Type.Optional(Type.Integer()),
    minSize: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    maxSize: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    preferredSize: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'QualityDefinitionResource', additionalProperties: false },
)

export type QualityDefinitionResource = Static<typeof QualityDefinitionResourceSchema>

export const QualityProfileQualityItemResourceSchema = Type.Cyclic(
  {
    QualityProfileQualityItemResourceSchema: Type.Object(
      {
        id: Type.Optional(Type.Integer()),
        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        quality: Type.Optional(QualitySchema),
        items: Type.Optional(
          Type.Union([
            Type.Array(Type.Ref('QualityProfileQualityItemResourceSchema')),
            Type.Null(),
          ]),
        ),
        allowed: Type.Optional(Type.Boolean()),
      },
      { additionalProperties: false },
    ),
  },
  'QualityProfileQualityItemResourceSchema',
  { ref: 'QualityProfileQualityItemResource' },
)

export type QualityProfileQualityItemResource = Static<
  typeof QualityProfileQualityItemResourceSchema
>

export const QualityProfileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    upgradeAllowed: Type.Optional(Type.Boolean()),
    cutoff: Type.Optional(Type.Integer()),
    items: Type.Optional(
      Type.Union([Type.Array(QualityProfileQualityItemResourceSchema), Type.Null()]),
    ),
    minFormatScore: Type.Optional(Type.Integer()),
    cutoffFormatScore: Type.Optional(Type.Integer()),
    formatItems: Type.Optional(
      Type.Union([Type.Array(ProfileFormatItemResourceSchema), Type.Null()]),
    ),
  },
  { ref: 'QualityProfileResource', additionalProperties: false },
)

export type QualityProfileResource = Static<typeof QualityProfileResourceSchema>

export const QueueBulkResourceSchema = Type.Object(
  { ids: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])) },
  { ref: 'QueueBulkResource', additionalProperties: false },
)

export type QueueBulkResource = Static<typeof QueueBulkResourceSchema>

export const TrackedDownloadStatusSchema = Type.Union(
  [Type.Literal('ok'), Type.Literal('warning'), Type.Literal('error')],
  { ref: 'TrackedDownloadStatus' },
)

export type TrackedDownloadStatus = Static<typeof TrackedDownloadStatusSchema>

export const TrackedDownloadStateSchema = Type.Union(
  [
    Type.Literal('downloading'),
    Type.Literal('downloadFailed'),
    Type.Literal('downloadFailedPending'),
    Type.Literal('importBlocked'),
    Type.Literal('importPending'),
    Type.Literal('importing'),
    Type.Literal('importFailed'),
    Type.Literal('imported'),
    Type.Literal('ignored'),
  ],
  { ref: 'TrackedDownloadState' },
)

export type TrackedDownloadState = Static<typeof TrackedDownloadStateSchema>

export const TrackedDownloadStatusMessageSchema = Type.Object(
  {
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    messages: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'TrackedDownloadStatusMessage', additionalProperties: false },
)

export type TrackedDownloadStatusMessage = Static<typeof TrackedDownloadStatusMessageSchema>

export const QueueResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    artistId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    albumId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    artist: Type.Optional(ArtistResourceSchema),
    album: Type.Optional(AlbumResourceSchema),
    quality: Type.Optional(QualityModelSchema),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    customFormatScore: Type.Optional(Type.Integer()),
    size: Type.Optional(Type.Number()),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sizeleft: Type.Optional(Type.Number()),
    timeleft: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    estimatedCompletionTime: Type.Optional(
      Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
    ),
    added: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    trackedDownloadStatus: Type.Optional(TrackedDownloadStatusSchema),
    trackedDownloadState: Type.Optional(TrackedDownloadStateSchema),
    statusMessages: Type.Optional(
      Type.Union([Type.Array(TrackedDownloadStatusMessageSchema), Type.Null()]),
    ),
    errorMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    protocol: Type.Optional(DownloadProtocolSchema),
    downloadClient: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadClientHasPostImportCategory: Type.Optional(Type.Boolean()),
    indexer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    outputPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    trackFileCount: Type.Optional(Type.Integer()),
    trackHasFileCount: Type.Optional(Type.Integer()),
    downloadForced: Type.Optional(Type.Boolean()),
  },
  { ref: 'QueueResource', additionalProperties: false },
)

export type QueueResource = Static<typeof QueueResourceSchema>

export const QueueResourcePagingResourceSchema = Type.Object(
  {
    page: Type.Optional(Type.Integer()),
    pageSize: Type.Optional(Type.Integer()),
    sortKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    sortDirection: Type.Optional(SortDirectionSchema),
    totalRecords: Type.Optional(Type.Integer()),
    records: Type.Optional(Type.Union([Type.Array(QueueResourceSchema), Type.Null()])),
  },
  { ref: 'QueueResourcePagingResource', additionalProperties: false },
)

export type QueueResourcePagingResource = Static<typeof QueueResourcePagingResourceSchema>

export const QueueStatusResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    totalCount: Type.Optional(Type.Integer()),
    count: Type.Optional(Type.Integer()),
    unknownCount: Type.Optional(Type.Integer()),
    errors: Type.Optional(Type.Boolean()),
    warnings: Type.Optional(Type.Boolean()),
    unknownErrors: Type.Optional(Type.Boolean()),
    unknownWarnings: Type.Optional(Type.Boolean()),
  },
  { ref: 'QueueStatusResource', additionalProperties: false },
)

export type QueueStatusResource = Static<typeof QueueStatusResourceSchema>

export const ReleaseProfileResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    enabled: Type.Optional(Type.Boolean()),
    required: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    ignored: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    indexerId: Type.Optional(Type.Integer()),
    tags: Type.Optional(
      Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
    ),
  },
  { ref: 'ReleaseProfileResource', additionalProperties: false },
)

export type ReleaseProfileResource = Static<typeof ReleaseProfileResourceSchema>

export const ReleaseResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    guid: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    qualityWeight: Type.Optional(Type.Integer()),
    age: Type.Optional(Type.Integer()),
    ageHours: Type.Optional(Type.Number()),
    ageMinutes: Type.Optional(Type.Number()),
    size: Type.Optional(Type.Integer()),
    indexerId: Type.Optional(Type.Integer()),
    indexer: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    subGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    discography: Type.Optional(Type.Boolean()),
    sceneSource: Type.Optional(Type.Boolean()),
    airDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    artistName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    albumTitle: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    approved: Type.Optional(Type.Boolean()),
    temporarilyRejected: Type.Optional(Type.Boolean()),
    rejected: Type.Optional(Type.Boolean()),
    rejections: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    publishDate: Type.Optional(Type.String({ format: 'date-time' })),
    commentUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    infoUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    downloadAllowed: Type.Optional(Type.Boolean()),
    releaseWeight: Type.Optional(Type.Integer()),
    customFormats: Type.Optional(Type.Union([Type.Array(CustomFormatResourceSchema), Type.Null()])),
    customFormatScore: Type.Optional(Type.Integer()),
    magnetUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    infoHash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    seeders: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    leechers: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    protocol: Type.Optional(DownloadProtocolSchema),
    indexerFlags: Type.Optional(Type.Integer()),
    artistId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    albumId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    downloadClientId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    downloadClient: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ReleaseResource', additionalProperties: false },
)

export type ReleaseResource = Static<typeof ReleaseResourceSchema>

export const RemotePathMappingResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    host: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    remotePath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    localPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'RemotePathMappingResource', additionalProperties: false },
)

export type RemotePathMappingResource = Static<typeof RemotePathMappingResourceSchema>

export const RenameTrackResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    artistId: Type.Optional(Type.Integer()),
    albumId: Type.Optional(Type.Integer()),
    trackNumbers: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    trackFileId: Type.Optional(Type.Integer()),
    existingPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    newPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'RenameTrackResource', additionalProperties: false },
)

export type RenameTrackResource = Static<typeof RenameTrackResourceSchema>

export const TagDifferenceSchema = Type.Object(
  {
    field: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    oldValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    newValue: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TagDifference', additionalProperties: false },
)

export type TagDifference = Static<typeof TagDifferenceSchema>

export const RetagTrackResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    artistId: Type.Optional(Type.Integer()),
    albumId: Type.Optional(Type.Integer()),
    trackNumbers: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    trackFileId: Type.Optional(Type.Integer()),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    changes: Type.Optional(Type.Union([Type.Array(TagDifferenceSchema), Type.Null()])),
  },
  { ref: 'RetagTrackResource', additionalProperties: false },
)

export type RetagTrackResource = Static<typeof RetagTrackResourceSchema>

export const RootFolderResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    defaultMetadataProfileId: Type.Optional(Type.Integer()),
    defaultQualityProfileId: Type.Optional(Type.Integer()),
    defaultMonitorOption: Type.Optional(MonitorTypesSchema),
    defaultNewItemMonitorOption: Type.Optional(NewItemMonitorTypesSchema),
    defaultTags: Type.Optional(
      Type.Union([Type.Array(Type.Integer(), { uniqueItems: true }), Type.Null()]),
    ),
    accessible: Type.Optional(Type.Boolean()),
    freeSpace: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    totalSpace: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'RootFolderResource', additionalProperties: false },
)

export type RootFolderResource = Static<typeof RootFolderResourceSchema>

export const RuntimeModeSchema = Type.Union(
  [Type.Literal('console'), Type.Literal('service'), Type.Literal('tray')],
  { ref: 'RuntimeMode' },
)

export type RuntimeMode = Static<typeof RuntimeModeSchema>

export const SearchResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    foreignId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    artist: Type.Optional(ArtistResourceSchema),
    album: Type.Optional(AlbumResourceSchema),
  },
  { ref: 'SearchResource', additionalProperties: false },
)

export type SearchResource = Static<typeof SearchResourceSchema>

export const SystemResourceSchema = Type.Object(
  {
    appName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    instanceName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    version: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    buildTime: Type.Optional(Type.String({ format: 'date-time' })),
    isDebug: Type.Optional(Type.Boolean()),
    isProduction: Type.Optional(Type.Boolean()),
    isAdmin: Type.Optional(Type.Boolean()),
    isUserInteractive: Type.Optional(Type.Boolean()),
    startupPath: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    appData: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    osName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    osVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    isNetCore: Type.Optional(Type.Boolean()),
    isLinux: Type.Optional(Type.Boolean()),
    isOsx: Type.Optional(Type.Boolean()),
    isWindows: Type.Optional(Type.Boolean()),
    isDocker: Type.Optional(Type.Boolean()),
    mode: Type.Optional(RuntimeModeSchema),
    branch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    databaseType: Type.Optional(DatabaseTypeSchema),
    databaseVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    authentication: Type.Optional(AuthenticationTypeSchema),
    migrationVersion: Type.Optional(Type.Integer()),
    urlBase: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    runtimeVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    runtimeName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    startTime: Type.Optional(Type.String({ format: 'date-time' })),
    packageVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    packageAuthor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    packageUpdateMechanism: Type.Optional(UpdateMechanismSchema),
    packageUpdateMechanismMessage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SystemResource', additionalProperties: false },
)

export type SystemResource = Static<typeof SystemResourceSchema>

export const TagDetailsResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    delayProfileIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    importListIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    notificationIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    restrictionIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    indexerIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    downloadClientIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    autoTagIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    artistIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
  },
  { ref: 'TagDetailsResource', additionalProperties: false },
)

export type TagDetailsResource = Static<typeof TagDetailsResourceSchema>

export const TagResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TagResource', additionalProperties: false },
)

export type TagResource = Static<typeof TagResourceSchema>

export const TaskResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    taskName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    interval: Type.Optional(Type.Integer()),
    lastExecution: Type.Optional(Type.String({ format: 'date-time' })),
    lastStartTime: Type.Optional(Type.String({ format: 'date-time' })),
    nextExecution: Type.Optional(Type.String({ format: 'date-time' })),
    lastDuration: Type.Optional(Type.String({ readOnly: true })),
  },
  { ref: 'TaskResource', additionalProperties: false },
)

export type TaskResource = Static<typeof TaskResourceSchema>

export const TrackFileListResourceSchema = Type.Object(
  {
    trackFileIds: Type.Optional(Type.Union([Type.Array(Type.Integer()), Type.Null()])),
    quality: Type.Optional(QualityModelSchema),
    sceneName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseGroup: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'TrackFileListResource', additionalProperties: false },
)

export type TrackFileListResource = Static<typeof TrackFileListResourceSchema>

export const UiConfigResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    firstDayOfWeek: Type.Optional(Type.Integer()),
    calendarWeekColumnHeader: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    shortDateFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    longDateFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    timeFormat: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    showRelativeDates: Type.Optional(Type.Boolean()),
    enableColorImpairedMode: Type.Optional(Type.Boolean()),
    uiLanguage: Type.Optional(Type.Integer()),
    expandAlbumByDefault: Type.Optional(Type.Boolean()),
    expandSingleByDefault: Type.Optional(Type.Boolean()),
    expandEPByDefault: Type.Optional(Type.Boolean()),
    expandBroadcastByDefault: Type.Optional(Type.Boolean()),
    expandOtherByDefault: Type.Optional(Type.Boolean()),
    theme: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UiConfigResource', additionalProperties: false },
)

export type UiConfigResource = Static<typeof UiConfigResourceSchema>

export const UpdateChangesSchema = Type.Object(
  {
    new: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    fixed: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'UpdateChanges', additionalProperties: false },
)

export type UpdateChanges = Static<typeof UpdateChangesSchema>

export const UpdateResourceSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    version: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    branch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    releaseDate: Type.Optional(Type.String({ format: 'date-time' })),
    fileName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    installed: Type.Optional(Type.Boolean()),
    installedOn: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    installable: Type.Optional(Type.Boolean()),
    latest: Type.Optional(Type.Boolean()),
    changes: Type.Optional(UpdateChangesSchema),
    hash: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'UpdateResource', additionalProperties: false },
)

export type UpdateResource = Static<typeof UpdateResourceSchema>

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
