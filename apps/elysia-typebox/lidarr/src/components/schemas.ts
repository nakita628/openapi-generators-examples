import { t } from 'elysia'

export const AlbumAddTypeSchema = t.UnionEnum(['automatic', 'manual'], { default: undefined })

export const AddAlbumOptionsSchema = t.Object(
  { addType: t.Optional(AlbumAddTypeSchema), searchForNewAlbum: t.Optional(t.Boolean()) },
  { additionalProperties: false },
)

export const MonitorTypesSchema = t.UnionEnum(
  ['all', 'future', 'missing', 'existing', 'latest', 'first', 'none', 'unknown'],
  { default: undefined },
)

export const AddArtistOptionsSchema = t.Object(
  {
    monitor: t.Optional(MonitorTypesSchema),
    albumsToMonitor: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    monitored: t.Optional(t.Boolean()),
    searchForMissingAlbums: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const MediumResourceSchema = t.Object(
  {
    mediumNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    mediumName: t.Optional(t.Union([t.String(), t.Null()])),
    mediumFormat: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const AlbumReleaseResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    albumId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    foreignReleaseId: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    status: t.Optional(t.Union([t.String(), t.Null()])),
    duration: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    trackCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    media: t.Optional(t.Union([t.Array(MediumResourceSchema), t.Null()])),
    mediumCount: t.ReadonlyOptional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
    ),
    disambiguation: t.Optional(t.Union([t.String(), t.Null()])),
    country: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    label: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    format: t.Optional(t.Union([t.String(), t.Null()])),
    monitored: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const RatingsSchema = t.Object(
  {
    votes: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    value: t.Optional(t.Number({ format: 'double' })),
  },
  { additionalProperties: false },
)

export const ArtistStatusTypeSchema = t.UnionEnum(['continuing', 'ended', 'deleted'], {
  default: undefined,
})

export const LinksSchema = t.Object(
  {
    url: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const MediaCoverTypesSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const MediaCoverSchema = t.Object(
  {
    url: t.Optional(t.Union([t.String(), t.Null()])),
    coverType: t.Optional(MediaCoverTypesSchema),
    extension: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    remoteUrl: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const MemberSchema = t.Object(
  {
    name: t.Optional(t.Union([t.String(), t.Null()])),
    instrument: t.Optional(t.Union([t.String(), t.Null()])),
    images: t.Optional(t.Union([t.Array(MediaCoverSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const NewItemMonitorTypesSchema = t.UnionEnum(['all', 'none', 'new'], { default: undefined })

export const ArtistStatisticsResourceSchema = t.Object(
  {
    albumCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    trackFileCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    trackCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalTrackCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sizeOnDisk: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    percentOfTracks: t.ReadonlyOptional(t.Number({ format: 'double', readOnly: true })),
  },
  { additionalProperties: false },
)

export const AlbumStatisticsResourceSchema = t.Object(
  {
    trackFileCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    trackCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    totalTrackCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sizeOnDisk: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    percentOfTracks: t.ReadonlyOptional(t.Number({ format: 'double', readOnly: true })),
  },
  { additionalProperties: false },
)

export const AlbumResourceSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      title: t.Optional(t.Union([t.String(), t.Null()])),
      disambiguation: t.Optional(t.Union([t.String(), t.Null()])),
      overview: t.Optional(t.Union([t.String(), t.Null()])),
      artistId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      foreignAlbumId: t.Optional(t.Union([t.String(), t.Null()])),
      monitored: t.Optional(t.Boolean()),
      anyReleaseOk: t.Optional(t.Boolean()),
      profileId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      duration: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      albumType: t.Optional(t.Union([t.String(), t.Null()])),
      secondaryTypes: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
      mediumCount: t.ReadonlyOptional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
      ),
      ratings: t.Optional(RatingsSchema),
      releaseDate: t.Optional(t.Union([t.Date(), t.Null()])),
      releases: t.Optional(t.Union([t.Array(AlbumReleaseResourceSchema), t.Null()])),
      genres: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
      media: t.Optional(t.Union([t.Array(MediumResourceSchema), t.Null()])),
      artist: t.Optional(
        t.Object(
          {
            id: t.Optional(
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
            ),
            status: t.Optional(ArtistStatusTypeSchema),
            ended: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
            artistName: t.Optional(t.Union([t.String(), t.Null()])),
            foreignArtistId: t.Optional(t.Union([t.String(), t.Null()])),
            mbId: t.Optional(t.Union([t.String(), t.Null()])),
            tadbId: t.Optional(
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
            ),
            discogsId: t.Optional(
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
            ),
            allMusicId: t.Optional(t.Union([t.String(), t.Null()])),
            overview: t.Optional(t.Union([t.String(), t.Null()])),
            artistType: t.Optional(t.Union([t.String(), t.Null()])),
            disambiguation: t.Optional(t.Union([t.String(), t.Null()])),
            links: t.Optional(t.Union([t.Array(LinksSchema), t.Null()])),
            nextAlbum: t.Optional(Self),
            lastAlbum: t.Optional(Self),
            images: t.Optional(t.Union([t.Array(MediaCoverSchema), t.Null()])),
            members: t.Optional(t.Union([t.Array(MemberSchema), t.Null()])),
            remotePoster: t.Optional(t.Union([t.String(), t.Null()])),
            path: t.Optional(t.Union([t.String(), t.Null()])),
            qualityProfileId: t.Optional(
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
            ),
            metadataProfileId: t.Optional(
              t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
            ),
            monitored: t.Optional(t.Boolean()),
            monitorNewItems: t.Optional(NewItemMonitorTypesSchema),
            rootFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
            folder: t.Optional(t.Union([t.String(), t.Null()])),
            genres: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
            cleanName: t.Optional(t.Union([t.String(), t.Null()])),
            sortName: t.Optional(t.Union([t.String(), t.Null()])),
            tags: t.Optional(
              t.Union([
                t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
                  uniqueItems: true,
                }),
                t.Null(),
              ]),
            ),
            added: t.Optional(t.Date()),
            addOptions: t.Optional(AddArtistOptionsSchema),
            ratings: t.Optional(RatingsSchema),
            statistics: t.Optional(ArtistStatisticsResourceSchema),
          },
          { additionalProperties: false },
        ),
      ),
      images: t.Optional(t.Union([t.Array(MediaCoverSchema), t.Null()])),
      links: t.Optional(t.Union([t.Array(LinksSchema), t.Null()])),
      lastSearchTime: t.Optional(t.Union([t.Date(), t.Null()])),
      statistics: t.Optional(AlbumStatisticsResourceSchema),
      addOptions: t.Optional(AddAlbumOptionsSchema),
      remoteCover: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const ArtistResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    status: t.Optional(ArtistStatusTypeSchema),
    ended: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    artistName: t.Optional(t.Union([t.String(), t.Null()])),
    foreignArtistId: t.Optional(t.Union([t.String(), t.Null()])),
    mbId: t.Optional(t.Union([t.String(), t.Null()])),
    tadbId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    discogsId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    allMusicId: t.Optional(t.Union([t.String(), t.Null()])),
    overview: t.Optional(t.Union([t.String(), t.Null()])),
    artistType: t.Optional(t.Union([t.String(), t.Null()])),
    disambiguation: t.Optional(t.Union([t.String(), t.Null()])),
    links: t.Optional(t.Union([t.Array(LinksSchema), t.Null()])),
    nextAlbum: t.Optional(AlbumResourceSchema),
    lastAlbum: t.Optional(AlbumResourceSchema),
    images: t.Optional(t.Union([t.Array(MediaCoverSchema), t.Null()])),
    members: t.Optional(t.Union([t.Array(MemberSchema), t.Null()])),
    remotePoster: t.Optional(t.Union([t.String(), t.Null()])),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    qualityProfileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    metadataProfileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    monitored: t.Optional(t.Boolean()),
    monitorNewItems: t.Optional(NewItemMonitorTypesSchema),
    rootFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
    folder: t.Optional(t.Union([t.String(), t.Null()])),
    genres: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    cleanName: t.Optional(t.Union([t.String(), t.Null()])),
    sortName: t.Optional(t.Union([t.String(), t.Null()])),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        t.Null(),
      ]),
    ),
    added: t.Optional(t.Date()),
    addOptions: t.Optional(AddArtistOptionsSchema),
    ratings: t.Optional(RatingsSchema),
    statistics: t.Optional(ArtistStatisticsResourceSchema),
  },
  { additionalProperties: false },
)

export const SortDirectionSchema = t.UnionEnum(['default', 'ascending', 'descending'], {
  default: undefined,
})

export const AlbumResourcePagingResourceSchema = t.Object(
  {
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sortKey: t.Optional(t.Union([t.String(), t.Null()])),
    sortDirection: t.Optional(SortDirectionSchema),
    totalRecords: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    records: t.Optional(t.Union([t.Array(AlbumResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const AlbumStudioArtistResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    monitored: t.Optional(t.Union([t.Boolean(), t.Null()])),
    albums: t.Optional(t.Union([t.Array(AlbumResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const MonitoringOptionsSchema = t.Object(
  {
    monitor: t.Optional(MonitorTypesSchema),
    albumsToMonitor: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    monitored: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const AlbumStudioResourceSchema = t.Object(
  {
    artist: t.Optional(t.Union([t.Array(AlbumStudioArtistResourceSchema), t.Null()])),
    monitoringOptions: t.Optional(MonitoringOptionsSchema),
    monitorNewItems: t.Optional(NewItemMonitorTypesSchema),
  },
  { additionalProperties: false },
)

export const AlbumsMonitoredResourceSchema = t.Object(
  {
    albumIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    monitored: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const AllowFingerprintingSchema = t.UnionEnum(['never', 'newFiles', 'allFiles'], {
  default: undefined,
})

export const ApplyTagsSchema = t.UnionEnum(['add', 'remove', 'replace'], { default: undefined })

export const ArtistEditorResourceSchema = t.Object(
  {
    artistIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    monitored: t.Optional(t.Union([t.Boolean(), t.Null()])),
    monitorNewItems: t.Optional(NewItemMonitorTypesSchema),
    qualityProfileId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    metadataProfileId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    rootFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    applyTags: t.Optional(ApplyTagsSchema),
    moveFiles: t.Optional(t.Boolean()),
    deleteFiles: t.Optional(t.Boolean()),
    addImportListExclusion: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ArtistTitleInfoSchema = t.Object(
  {
    title: t.Optional(t.Union([t.String(), t.Null()])),
    titleWithoutYear: t.Optional(t.Union([t.String(), t.Null()])),
    year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const AuthenticationRequiredTypeSchema = t.UnionEnum(
  ['enabled', 'disabledForLocalAddresses'],
  { default: undefined },
)

export const AuthenticationTypeSchema = t.UnionEnum(['none', 'basic', 'forms', 'external'], {
  default: undefined,
})

export const SelectOptionSchema = t.Object(
  {
    value: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    hint: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PrivacyLevelSchema = t.UnionEnum(['normal', 'password', 'apiKey', 'userName'], {
  default: undefined,
})

export const FieldSchema = t.Object(
  {
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    unit: t.Optional(t.Union([t.String(), t.Null()])),
    helpText: t.Optional(t.Union([t.String(), t.Null()])),
    helpTextWarning: t.Optional(t.Union([t.String(), t.Null()])),
    helpLink: t.Optional(t.Union([t.String(), t.Null()])),
    value: t.Optional(t.Unknown()),
    type: t.Optional(t.Union([t.String(), t.Null()])),
    advanced: t.Optional(t.Boolean()),
    selectOptions: t.Optional(t.Union([t.Array(SelectOptionSchema), t.Null()])),
    selectOptionsProviderAction: t.Optional(t.Union([t.String(), t.Null()])),
    section: t.Optional(t.Union([t.String(), t.Null()])),
    hidden: t.Optional(t.Union([t.String(), t.Null()])),
    privacy: t.Optional(PrivacyLevelSchema),
    placeholder: t.Optional(t.Union([t.String(), t.Null()])),
    isFloat: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const AutoTaggingSpecificationSchemaSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    implementation: t.Optional(t.Union([t.String(), t.Null()])),
    implementationName: t.Optional(t.Union([t.String(), t.Null()])),
    negate: t.Optional(t.Boolean()),
    required: t.Optional(t.Boolean()),
    fields: t.Optional(t.Union([t.Array(FieldSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const AutoTaggingResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    removeTagsAutomatically: t.Optional(t.Boolean()),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        t.Null(),
      ]),
    ),
    specifications: t.Optional(t.Union([t.Array(AutoTaggingSpecificationSchemaSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const BackupTypeSchema = t.UnionEnum(['scheduled', 'manual', 'update'], {
  default: undefined,
})

export const BackupResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(BackupTypeSchema),
    size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    time: t.Optional(t.Date()),
  },
  { additionalProperties: false },
)

export const BlocklistBulkResourceSchema = t.Object(
  {
    ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const QualitySchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RevisionSchema = t.Object(
  {
    version: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    real: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    isRepack: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const QualityModelSchema = t.Object(
  { quality: t.Optional(QualitySchema), revision: t.Optional(RevisionSchema) },
  { additionalProperties: false },
)

export const CustomFormatSpecificationSchemaSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      implementation: t.Optional(t.Union([t.String(), t.Null()])),
      implementationName: t.Optional(t.Union([t.String(), t.Null()])),
      infoLink: t.Optional(t.Union([t.String(), t.Null()])),
      negate: t.Optional(t.Boolean()),
      required: t.Optional(t.Boolean()),
      fields: t.Optional(t.Union([t.Array(FieldSchema), t.Null()])),
      presets: t.Optional(t.Union([t.Array(Self), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const CustomFormatResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    includeCustomFormatWhenRenaming: t.Optional(t.Union([t.Boolean(), t.Null()])),
    specifications: t.Optional(t.Union([t.Array(CustomFormatSpecificationSchemaSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const DownloadProtocolSchema = t.UnionEnum(['unknown', 'usenet', 'torrent'], {
  default: undefined,
})

export const BlocklistResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    artistId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    albumIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    sourceTitle: t.Optional(t.Union([t.String(), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    customFormats: t.Optional(t.Union([t.Array(CustomFormatResourceSchema), t.Null()])),
    date: t.Optional(t.Date()),
    protocol: t.Optional(DownloadProtocolSchema),
    indexer: t.Optional(t.Union([t.String(), t.Null()])),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    artist: t.Optional(ArtistResourceSchema),
  },
  { additionalProperties: false },
)

export const BlocklistResourcePagingResourceSchema = t.Object(
  {
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sortKey: t.Optional(t.Union([t.String(), t.Null()])),
    sortDirection: t.Optional(SortDirectionSchema),
    totalRecords: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    records: t.Optional(t.Union([t.Array(BlocklistResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const CertificateValidationTypeSchema = t.UnionEnum(
  ['enabled', 'disabledForLocalAddresses', 'disabled'],
  { default: undefined },
)

export const CommandTriggerSchema = t.UnionEnum(['unspecified', 'manual', 'scheduled'], {
  default: undefined,
})

export const CommandSchema = t.Object(
  {
    sendUpdatesToClient: t.Optional(t.Boolean()),
    updateScheduledTask: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    completionMessage: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    requiresDiskAccess: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    isExclusive: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    isTypeExclusive: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    isLongRunning: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    name: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    lastExecutionTime: t.Optional(t.Union([t.Date(), t.Null()])),
    lastStartTime: t.Optional(t.Union([t.Date(), t.Null()])),
    trigger: t.Optional(CommandTriggerSchema),
    suppressMessages: t.Optional(t.Boolean()),
    clientUserAgent: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CommandPrioritySchema = t.UnionEnum(['normal', 'high', 'low'], { default: undefined })

export const CommandStatusSchema = t.UnionEnum(
  ['queued', 'started', 'completed', 'failed', 'aborted', 'cancelled', 'orphaned'],
  { default: undefined },
)

export const CommandResultSchema = t.UnionEnum(['unknown', 'successful', 'unsuccessful'], {
  default: undefined,
})

export const CommandResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    commandName: t.Optional(t.Union([t.String(), t.Null()])),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    body: t.Optional(CommandSchema),
    priority: t.Optional(CommandPrioritySchema),
    status: t.Optional(CommandStatusSchema),
    result: t.Optional(CommandResultSchema),
    queued: t.Optional(t.Date()),
    started: t.Optional(t.Union([t.Date(), t.Null()])),
    ended: t.Optional(t.Union([t.Date(), t.Null()])),
    duration: t.Optional(t.Union([t.String(), t.Null()])),
    exception: t.Optional(t.Union([t.String(), t.Null()])),
    trigger: t.Optional(CommandTriggerSchema),
    clientUserAgent: t.Optional(t.Union([t.String(), t.Null()])),
    stateChangeTime: t.Optional(t.Union([t.Date(), t.Null()])),
    sendUpdatesToClient: t.Optional(t.Boolean()),
    updateScheduledTask: t.Optional(t.Boolean()),
    lastExecutionTime: t.Optional(t.Union([t.Date(), t.Null()])),
  },
  { additionalProperties: false },
)

export const CustomFilterResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    type: t.Optional(t.Union([t.String(), t.Null()])),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    filters: t.Optional(t.Union([t.Array(t.Record(t.String(), t.Unknown())), t.Null()])),
  },
  { additionalProperties: false },
)

export const CustomFormatBulkResourceSchema = t.Object(
  {
    ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        t.Null(),
      ]),
    ),
    includeCustomFormatWhenRenaming: t.Optional(t.Union([t.Boolean(), t.Null()])),
  },
  { additionalProperties: false },
)

export const DatabaseTypeSchema = t.UnionEnum(['sqLite', 'postgreSQL'], { default: undefined })

export const DelayProfileResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    enableUsenet: t.Optional(t.Boolean()),
    enableTorrent: t.Optional(t.Boolean()),
    preferredProtocol: t.Optional(DownloadProtocolSchema),
    usenetDelay: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    torrentDelay: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    bypassIfHighestQuality: t.Optional(t.Boolean()),
    bypassIfAboveCustomFormatScore: t.Optional(t.Boolean()),
    minimumCustomFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    order: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const DiskSpaceResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    freeSpace: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    totalSpace: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  { additionalProperties: false },
)

export const DownloadClientBulkResourceSchema = t.Object(
  {
    ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    applyTags: t.Optional(ApplyTagsSchema),
    enable: t.Optional(t.Union([t.Boolean(), t.Null()])),
    priority: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    removeCompletedDownloads: t.Optional(t.Union([t.Boolean(), t.Null()])),
    removeFailedDownloads: t.Optional(t.Union([t.Boolean(), t.Null()])),
  },
  { additionalProperties: false },
)

export const DownloadClientConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    downloadClientWorkingFolders: t.Optional(t.Union([t.String(), t.Null()])),
    enableCompletedDownloadHandling: t.Optional(t.Boolean()),
    autoRedownloadFailed: t.Optional(t.Boolean()),
    autoRedownloadFailedFromInteractiveSearch: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ProviderMessageTypeSchema = t.UnionEnum(['info', 'warning', 'error'], {
  default: undefined,
})

export const ProviderMessageSchema = t.Object(
  {
    message: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(ProviderMessageTypeSchema),
  },
  { additionalProperties: false },
)

export const DownloadClientResourceSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      fields: t.Optional(t.Union([t.Array(FieldSchema), t.Null()])),
      implementationName: t.Optional(t.Union([t.String(), t.Null()])),
      implementation: t.Optional(t.Union([t.String(), t.Null()])),
      configContract: t.Optional(t.Union([t.String(), t.Null()])),
      infoLink: t.Optional(t.Union([t.String(), t.Null()])),
      message: t.Optional(ProviderMessageSchema),
      tags: t.Optional(
        t.Union([
          t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
            uniqueItems: true,
          }),
          t.Null(),
        ]),
      ),
      presets: t.Optional(t.Union([t.Array(Self), t.Null()])),
      enable: t.Optional(t.Boolean()),
      protocol: t.Optional(DownloadProtocolSchema),
      priority: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      removeCompletedDownloads: t.Optional(t.Boolean()),
      removeFailedDownloads: t.Optional(t.Boolean()),
    },
    { additionalProperties: false },
  ),
)

export const EntityHistoryEventTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const FileDateTypeSchema = t.UnionEnum(['none', 'albumReleaseDate'], { default: undefined })

export const HealthCheckResultSchema = t.UnionEnum(['ok', 'notice', 'warning', 'error'], {
  default: undefined,
})

export const HealthResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    source: t.Optional(t.Union([t.String(), t.Null()])),
    type: t.Optional(HealthCheckResultSchema),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    wikiUrl: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const MediaInfoResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    audioChannels: t.Optional(t.Number({ format: 'double' })),
    audioBitRate: t.Optional(t.Union([t.String(), t.Null()])),
    audioCodec: t.Optional(t.Union([t.String(), t.Null()])),
    audioBits: t.Optional(t.Union([t.String(), t.Null()])),
    audioSampleRate: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const IsoCountrySchema = t.Object(
  {
    twoLetterCode: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const MediaInfoModelSchema = t.Object(
  {
    audioFormat: t.Optional(t.Union([t.String(), t.Null()])),
    audioBitrate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    audioChannels: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    audioBits: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    audioSampleRate: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const ParsedTrackInfoSchema = t.Object(
  {
    title: t.Optional(t.Union([t.String(), t.Null()])),
    cleanTitle: t.Optional(t.Union([t.String(), t.Null()])),
    artistTitle: t.Optional(t.Union([t.String(), t.Null()])),
    albumTitle: t.Optional(t.Union([t.String(), t.Null()])),
    artistTitleInfo: t.Optional(ArtistTitleInfoSchema),
    artistMBId: t.Optional(t.Union([t.String(), t.Null()])),
    albumMBId: t.Optional(t.Union([t.String(), t.Null()])),
    releaseMBId: t.Optional(t.Union([t.String(), t.Null()])),
    recordingMBId: t.Optional(t.Union([t.String(), t.Null()])),
    trackMBId: t.Optional(t.Union([t.String(), t.Null()])),
    discNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    discCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    country: t.Optional(IsoCountrySchema),
    year: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    catalogNumber: t.Optional(t.Union([t.String(), t.Null()])),
    disambiguation: t.Optional(t.Union([t.String(), t.Null()])),
    duration: t.Optional(t.String()),
    quality: t.Optional(QualityModelSchema),
    mediaInfo: t.Optional(MediaInfoModelSchema),
    trackNumbers: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
    releaseHash: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const TrackFileResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    artistId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    albumId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    dateAdded: t.Optional(t.Date()),
    sceneName: t.Optional(t.Union([t.String(), t.Null()])),
    releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    qualityWeight: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    customFormats: t.Optional(t.Union([t.Array(CustomFormatResourceSchema), t.Null()])),
    customFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    indexerFlags: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    mediaInfo: t.Optional(MediaInfoResourceSchema),
    qualityCutoffNotMet: t.Optional(t.Boolean()),
    audioTags: t.Optional(ParsedTrackInfoSchema),
  },
  { additionalProperties: false },
)

export const TrackResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    artistId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    foreignTrackId: t.Optional(t.Union([t.String(), t.Null()])),
    foreignRecordingId: t.Optional(t.Union([t.String(), t.Null()])),
    trackFileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    albumId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    explicit: t.Optional(t.Boolean()),
    absoluteTrackNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    trackNumber: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    duration: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    trackFile: t.Optional(TrackFileResourceSchema),
    mediumNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    hasFile: t.Optional(t.Boolean()),
    artist: t.Optional(ArtistResourceSchema),
    ratings: t.Optional(RatingsSchema),
  },
  { additionalProperties: false },
)

export const HistoryResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    albumId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    artistId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    trackId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sourceTitle: t.Optional(t.Union([t.String(), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    customFormats: t.Optional(t.Union([t.Array(CustomFormatResourceSchema), t.Null()])),
    customFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    qualityCutoffNotMet: t.Optional(t.Boolean()),
    date: t.Optional(t.Date()),
    downloadId: t.Optional(t.Union([t.String(), t.Null()])),
    eventType: t.Optional(EntityHistoryEventTypeSchema),
    data: t.Optional(t.Union([t.Record(t.String(), t.Union([t.String(), t.Null()])), t.Null()])),
    album: t.Optional(AlbumResourceSchema),
    artist: t.Optional(ArtistResourceSchema),
    track: t.Optional(TrackResourceSchema),
  },
  { additionalProperties: false },
)

export const HistoryResourcePagingResourceSchema = t.Object(
  {
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sortKey: t.Optional(t.Union([t.String(), t.Null()])),
    sortDirection: t.Optional(SortDirectionSchema),
    totalRecords: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    records: t.Optional(t.Union([t.Array(HistoryResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateMechanismSchema = t.UnionEnum(
  ['builtIn', 'script', 'external', 'apt', 'docker'],
  { default: undefined },
)

export const ProxyTypeSchema = t.UnionEnum(['http', 'socks4', 'socks5'], { default: undefined })

export const HostConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    bindAddress: t.Optional(t.Union([t.String(), t.Null()])),
    port: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sslPort: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    enableSsl: t.Optional(t.Boolean()),
    launchBrowser: t.Optional(t.Boolean()),
    authenticationMethod: t.Optional(AuthenticationTypeSchema),
    authenticationRequired: t.Optional(AuthenticationRequiredTypeSchema),
    analyticsEnabled: t.Optional(t.Boolean()),
    username: t.Optional(t.Union([t.String(), t.Null()])),
    password: t.Optional(t.Union([t.String(), t.Null()])),
    passwordConfirmation: t.Optional(t.Union([t.String(), t.Null()])),
    logLevel: t.Optional(t.Union([t.String(), t.Null()])),
    logSizeLimit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    consoleLogLevel: t.Optional(t.Union([t.String(), t.Null()])),
    branch: t.Optional(t.Union([t.String(), t.Null()])),
    apiKey: t.Optional(t.Union([t.String(), t.Null()])),
    sslCertPath: t.Optional(t.Union([t.String(), t.Null()])),
    sslCertPassword: t.Optional(t.Union([t.String(), t.Null()])),
    urlBase: t.Optional(t.Union([t.String(), t.Null()])),
    instanceName: t.Optional(t.Union([t.String(), t.Null()])),
    applicationUrl: t.Optional(t.Union([t.String(), t.Null()])),
    updateAutomatically: t.Optional(t.Boolean()),
    updateMechanism: t.Optional(UpdateMechanismSchema),
    updateScriptPath: t.Optional(t.Union([t.String(), t.Null()])),
    proxyEnabled: t.Optional(t.Boolean()),
    proxyType: t.Optional(ProxyTypeSchema),
    proxyHostname: t.Optional(t.Union([t.String(), t.Null()])),
    proxyPort: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    proxyUsername: t.Optional(t.Union([t.String(), t.Null()])),
    proxyPassword: t.Optional(t.Union([t.String(), t.Null()])),
    proxyBypassFilter: t.Optional(t.Union([t.String(), t.Null()])),
    proxyBypassLocalAddresses: t.Optional(t.Boolean()),
    certificateValidation: t.Optional(CertificateValidationTypeSchema),
    backupFolder: t.Optional(t.Union([t.String(), t.Null()])),
    backupInterval: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    backupRetention: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    trustCgnatIpAddresses: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ImportListBulkResourceSchema = t.Object(
  {
    ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    applyTags: t.Optional(ApplyTagsSchema),
    enableAutomaticAdd: t.Optional(t.Union([t.Boolean(), t.Null()])),
    rootFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
    qualityProfileId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ImportListExclusionResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    foreignId: t.Optional(t.Union([t.String(), t.Null()])),
    artistName: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ImportListMonitorTypeSchema = t.UnionEnum(['none', 'specificAlbum', 'entireArtist'], {
  default: undefined,
})

export const ImportListTypeSchema = t.UnionEnum(
  ['program', 'spotify', 'lastFm', 'other', 'advanced'],
  { default: undefined },
)

export const ImportListResourceSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      fields: t.Optional(t.Union([t.Array(FieldSchema), t.Null()])),
      implementationName: t.Optional(t.Union([t.String(), t.Null()])),
      implementation: t.Optional(t.Union([t.String(), t.Null()])),
      configContract: t.Optional(t.Union([t.String(), t.Null()])),
      infoLink: t.Optional(t.Union([t.String(), t.Null()])),
      message: t.Optional(ProviderMessageSchema),
      tags: t.Optional(
        t.Union([
          t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
            uniqueItems: true,
          }),
          t.Null(),
        ]),
      ),
      presets: t.Optional(t.Union([t.Array(Self), t.Null()])),
      enableAutomaticAdd: t.Optional(t.Boolean()),
      shouldMonitor: t.Optional(ImportListMonitorTypeSchema),
      shouldMonitorExisting: t.Optional(t.Boolean()),
      shouldSearch: t.Optional(t.Boolean()),
      rootFolderPath: t.Optional(t.Union([t.String(), t.Null()])),
      monitorNewItems: t.Optional(NewItemMonitorTypesSchema),
      qualityProfileId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      metadataProfileId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      listType: t.Optional(ImportListTypeSchema),
      listOrder: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      minRefreshInterval: t.Optional(t.String()),
    },
    { additionalProperties: false },
  ),
)

export const IndexerBulkResourceSchema = t.Object(
  {
    ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    applyTags: t.Optional(ApplyTagsSchema),
    enableRss: t.Optional(t.Union([t.Boolean(), t.Null()])),
    enableAutomaticSearch: t.Optional(t.Union([t.Boolean(), t.Null()])),
    enableInteractiveSearch: t.Optional(t.Union([t.Boolean(), t.Null()])),
    priority: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const IndexerConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    minimumAge: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    maximumSize: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    retention: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    rssSyncInterval: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const IndexerFlagResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    nameLower: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
  },
  { additionalProperties: false },
)

export const IndexerResourceSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      fields: t.Optional(t.Union([t.Array(FieldSchema), t.Null()])),
      implementationName: t.Optional(t.Union([t.String(), t.Null()])),
      implementation: t.Optional(t.Union([t.String(), t.Null()])),
      configContract: t.Optional(t.Union([t.String(), t.Null()])),
      infoLink: t.Optional(t.Union([t.String(), t.Null()])),
      message: t.Optional(ProviderMessageSchema),
      tags: t.Optional(
        t.Union([
          t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
            uniqueItems: true,
          }),
          t.Null(),
        ]),
      ),
      presets: t.Optional(t.Union([t.Array(Self), t.Null()])),
      enableRss: t.Optional(t.Boolean()),
      enableAutomaticSearch: t.Optional(t.Boolean()),
      enableInteractiveSearch: t.Optional(t.Boolean()),
      supportsRss: t.Optional(t.Boolean()),
      supportsSearch: t.Optional(t.Boolean()),
      protocol: t.Optional(DownloadProtocolSchema),
      priority: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
      downloadClientId: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      ),
    },
    { additionalProperties: false },
  ),
)

export const LanguageResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    nameLower: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
  },
  { additionalProperties: false },
)

export const LocalizationResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    strings: t.Optional(t.Union([t.Record(t.String(), t.Union([t.String(), t.Null()])), t.Null()])),
  },
  { additionalProperties: false },
)

export const LogFileResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filename: t.Optional(t.Union([t.String(), t.Null()])),
    lastWriteTime: t.Optional(t.Date()),
    contentsUrl: t.Optional(t.Union([t.String(), t.Null()])),
    downloadUrl: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LogResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    time: t.Optional(t.Date()),
    exception: t.Optional(t.Union([t.String(), t.Null()])),
    exceptionType: t.Optional(t.Union([t.String(), t.Null()])),
    level: t.Optional(t.Union([t.String(), t.Null()])),
    logger: t.Optional(t.Union([t.String(), t.Null()])),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    method: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const LogResourcePagingResourceSchema = t.Object(
  {
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sortKey: t.Optional(t.Union([t.String(), t.Null()])),
    sortDirection: t.Optional(SortDirectionSchema),
    totalRecords: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    records: t.Optional(t.Union([t.Array(LogResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const RejectionTypeSchema = t.UnionEnum(['permanent', 'temporary'], { default: undefined })

export const RejectionSchema = t.Object(
  { reason: t.Optional(t.Union([t.String(), t.Null()])), type: t.Optional(RejectionTypeSchema) },
  { additionalProperties: false },
)

export const ManualImportResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    artist: t.Optional(ArtistResourceSchema),
    album: t.Optional(AlbumResourceSchema),
    albumReleaseId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    tracks: t.Optional(t.Union([t.Array(TrackResourceSchema), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
    qualityWeight: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    downloadId: t.Optional(t.Union([t.String(), t.Null()])),
    indexerFlags: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    rejections: t.Optional(t.Union([t.Array(RejectionSchema), t.Null()])),
    audioTags: t.Optional(ParsedTrackInfoSchema),
    additionalFile: t.Optional(t.Boolean()),
    replaceExistingFiles: t.Optional(t.Boolean()),
    disableReleaseSwitching: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ManualImportUpdateResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    artistId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    albumId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    albumReleaseId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    tracks: t.Optional(t.Union([t.Array(TrackResourceSchema), t.Null()])),
    trackIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    quality: t.Optional(QualityModelSchema),
    releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
    indexerFlags: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    downloadId: t.Optional(t.Union([t.String(), t.Null()])),
    additionalFile: t.Optional(t.Boolean()),
    replaceExistingFiles: t.Optional(t.Boolean()),
    disableReleaseSwitching: t.Optional(t.Boolean()),
    rejections: t.Optional(t.Union([t.Array(RejectionSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const ProperDownloadTypesSchema = t.UnionEnum(
  ['preferAndUpgrade', 'doNotUpgrade', 'doNotPrefer'],
  { default: undefined },
)

export const RescanAfterRefreshTypeSchema = t.UnionEnum(['always', 'afterManual', 'never'], {
  default: undefined,
})

export const MediaManagementConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    autoUnmonitorPreviouslyDownloadedTracks: t.Optional(t.Boolean()),
    recycleBin: t.Optional(t.Union([t.String(), t.Null()])),
    recycleBinCleanupDays: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    downloadPropersAndRepacks: t.Optional(ProperDownloadTypesSchema),
    createEmptyArtistFolders: t.Optional(t.Boolean()),
    deleteEmptyFolders: t.Optional(t.Boolean()),
    fileDate: t.Optional(FileDateTypeSchema),
    watchLibraryForChanges: t.Optional(t.Boolean()),
    rescanAfterRefresh: t.Optional(RescanAfterRefreshTypeSchema),
    allowFingerprinting: t.Optional(AllowFingerprintingSchema),
    setPermissionsLinux: t.Optional(t.Boolean()),
    chmodFolder: t.Optional(t.Union([t.String(), t.Null()])),
    chownGroup: t.Optional(t.Union([t.String(), t.Null()])),
    skipFreeSpaceCheckWhenImporting: t.Optional(t.Boolean()),
    minimumFreeSpaceWhenImporting: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    copyUsingHardlinks: t.Optional(t.Boolean()),
    enableMediaInfo: t.Optional(t.Boolean()),
    useScriptImport: t.Optional(t.Boolean()),
    scriptImportPath: t.Optional(t.Union([t.String(), t.Null()])),
    importExtraFiles: t.Optional(t.Boolean()),
    extraFileExtensions: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const PrimaryAlbumTypeSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ProfilePrimaryAlbumTypeItemResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    albumType: t.Optional(PrimaryAlbumTypeSchema),
    allowed: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const SecondaryAlbumTypeSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ProfileSecondaryAlbumTypeItemResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    albumType: t.Optional(SecondaryAlbumTypeSchema),
    allowed: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ReleaseStatusSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ProfileReleaseStatusItemResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    releaseStatus: t.Optional(ReleaseStatusSchema),
    allowed: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const MetadataProfileResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    primaryAlbumTypes: t.Optional(
      t.Union([t.Array(ProfilePrimaryAlbumTypeItemResourceSchema), t.Null()]),
    ),
    secondaryAlbumTypes: t.Optional(
      t.Union([t.Array(ProfileSecondaryAlbumTypeItemResourceSchema), t.Null()]),
    ),
    releaseStatuses: t.Optional(
      t.Union([t.Array(ProfileReleaseStatusItemResourceSchema), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const WriteAudioTagsTypeSchema = t.UnionEnum(['no', 'newFiles', 'allFiles', 'sync'], {
  default: undefined,
})

export const MetadataProviderConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    metadataSource: t.Optional(t.Union([t.String(), t.Null()])),
    writeAudioTags: t.Optional(WriteAudioTagsTypeSchema),
    scrubAudioTags: t.Optional(t.Boolean()),
    embedCoverArt: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const MetadataResourceSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      fields: t.Optional(t.Union([t.Array(FieldSchema), t.Null()])),
      implementationName: t.Optional(t.Union([t.String(), t.Null()])),
      implementation: t.Optional(t.Union([t.String(), t.Null()])),
      configContract: t.Optional(t.Union([t.String(), t.Null()])),
      infoLink: t.Optional(t.Union([t.String(), t.Null()])),
      message: t.Optional(ProviderMessageSchema),
      tags: t.Optional(
        t.Union([
          t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
            uniqueItems: true,
          }),
          t.Null(),
        ]),
      ),
      presets: t.Optional(t.Union([t.Array(Self), t.Null()])),
      enable: t.Optional(t.Boolean()),
    },
    { additionalProperties: false },
  ),
)

export const NamingConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    renameTracks: t.Optional(t.Boolean()),
    replaceIllegalCharacters: t.Optional(t.Boolean()),
    colonReplacementFormat: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    standardTrackFormat: t.Optional(t.Union([t.String(), t.Null()])),
    multiDiscTrackFormat: t.Optional(t.Union([t.String(), t.Null()])),
    artistFolderFormat: t.Optional(t.Union([t.String(), t.Null()])),
    includeArtistName: t.Optional(t.Boolean()),
    includeAlbumTitle: t.Optional(t.Boolean()),
    includeQuality: t.Optional(t.Boolean()),
    replaceSpaces: t.Optional(t.Boolean()),
    separator: t.Optional(t.Union([t.String(), t.Null()])),
    numberStyle: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const NotificationResourceSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      fields: t.Optional(t.Union([t.Array(FieldSchema), t.Null()])),
      implementationName: t.Optional(t.Union([t.String(), t.Null()])),
      implementation: t.Optional(t.Union([t.String(), t.Null()])),
      configContract: t.Optional(t.Union([t.String(), t.Null()])),
      infoLink: t.Optional(t.Union([t.String(), t.Null()])),
      message: t.Optional(ProviderMessageSchema),
      tags: t.Optional(
        t.Union([
          t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
            uniqueItems: true,
          }),
          t.Null(),
        ]),
      ),
      presets: t.Optional(t.Union([t.Array(Self), t.Null()])),
      link: t.Optional(t.Union([t.String(), t.Null()])),
      onGrab: t.Optional(t.Boolean()),
      onReleaseImport: t.Optional(t.Boolean()),
      onUpgrade: t.Optional(t.Boolean()),
      onRename: t.Optional(t.Boolean()),
      onArtistAdd: t.Optional(t.Boolean()),
      onArtistDelete: t.Optional(t.Boolean()),
      onAlbumDelete: t.Optional(t.Boolean()),
      onHealthIssue: t.Optional(t.Boolean()),
      onHealthRestored: t.Optional(t.Boolean()),
      onDownloadFailure: t.Optional(t.Boolean()),
      onImportFailure: t.Optional(t.Boolean()),
      onTrackRetag: t.Optional(t.Boolean()),
      onApplicationUpdate: t.Optional(t.Boolean()),
      supportsOnGrab: t.Optional(t.Boolean()),
      supportsOnReleaseImport: t.Optional(t.Boolean()),
      supportsOnUpgrade: t.Optional(t.Boolean()),
      supportsOnRename: t.Optional(t.Boolean()),
      supportsOnArtistAdd: t.Optional(t.Boolean()),
      supportsOnArtistDelete: t.Optional(t.Boolean()),
      supportsOnAlbumDelete: t.Optional(t.Boolean()),
      supportsOnHealthIssue: t.Optional(t.Boolean()),
      supportsOnHealthRestored: t.Optional(t.Boolean()),
      includeHealthWarnings: t.Optional(t.Boolean()),
      supportsOnDownloadFailure: t.Optional(t.Boolean()),
      supportsOnImportFailure: t.Optional(t.Boolean()),
      supportsOnTrackRetag: t.Optional(t.Boolean()),
      supportsOnApplicationUpdate: t.Optional(t.Boolean()),
      testCommand: t.Optional(t.Union([t.String(), t.Null()])),
    },
    { additionalProperties: false },
  ),
)

export const ParsedAlbumInfoSchema = t.Object(
  {
    releaseTitle: t.Optional(t.Union([t.String(), t.Null()])),
    albumTitle: t.Optional(t.Union([t.String(), t.Null()])),
    artistName: t.Optional(t.Union([t.String(), t.Null()])),
    albumType: t.Optional(t.Union([t.String(), t.Null()])),
    artistTitleInfo: t.Optional(ArtistTitleInfoSchema),
    quality: t.Optional(QualityModelSchema),
    releaseDate: t.Optional(t.Union([t.String(), t.Null()])),
    discography: t.Optional(t.Boolean()),
    discographyStart: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    discographyEnd: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
    releaseHash: t.Optional(t.Union([t.String(), t.Null()])),
    releaseVersion: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const ParseResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    parsedAlbumInfo: t.Optional(ParsedAlbumInfoSchema),
    artist: t.Optional(ArtistResourceSchema),
    albums: t.Optional(t.Union([t.Array(AlbumResourceSchema), t.Null()])),
    customFormats: t.Optional(t.Union([t.Array(CustomFormatResourceSchema), t.Null()])),
    customFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  },
  { additionalProperties: false },
)

export const PingResourceSchema = t.Object(
  { status: t.Optional(t.Union([t.String(), t.Null()])) },
  { additionalProperties: false },
)

export const ProfileFormatItemResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    format: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    score: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  },
  { additionalProperties: false },
)

export const QualityDefinitionResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    quality: t.Optional(QualitySchema),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    weight: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    minSize: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    maxSize: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    preferredSize: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const QualityProfileQualityItemResourceSchema = t.Recursive((Self) =>
  t.Object(
    {
      id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
      name: t.Optional(t.Union([t.String(), t.Null()])),
      quality: t.Optional(QualitySchema),
      items: t.Optional(t.Union([t.Array(Self), t.Null()])),
      allowed: t.Optional(t.Boolean()),
    },
    { additionalProperties: false },
  ),
)

export const QualityProfileResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    upgradeAllowed: t.Optional(t.Boolean()),
    cutoff: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    items: t.Optional(t.Union([t.Array(QualityProfileQualityItemResourceSchema), t.Null()])),
    minFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    cutoffFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    formatItems: t.Optional(t.Union([t.Array(ProfileFormatItemResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const QueueBulkResourceSchema = t.Object(
  {
    ids: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const TrackedDownloadStatusSchema = t.UnionEnum(['ok', 'warning', 'error'], {
  default: undefined,
})

export const TrackedDownloadStateSchema = t.UnionEnum(
  [
    'downloading',
    'downloadFailed',
    'downloadFailedPending',
    'importBlocked',
    'importPending',
    'importing',
    'importFailed',
    'imported',
    'ignored',
  ],
  { default: undefined },
)

export const TrackedDownloadStatusMessageSchema = t.Object(
  {
    title: t.Optional(t.Union([t.String(), t.Null()])),
    messages: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const QueueResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    artistId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    albumId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    artist: t.Optional(ArtistResourceSchema),
    album: t.Optional(AlbumResourceSchema),
    quality: t.Optional(QualityModelSchema),
    customFormats: t.Optional(t.Union([t.Array(CustomFormatResourceSchema), t.Null()])),
    customFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    size: t.Optional(t.Number({ format: 'double' })),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    sizeleft: t.Optional(t.Number({ format: 'double' })),
    timeleft: t.Optional(t.Union([t.String(), t.Null()])),
    estimatedCompletionTime: t.Optional(t.Union([t.Date(), t.Null()])),
    added: t.Optional(t.Union([t.Date(), t.Null()])),
    status: t.Optional(t.Union([t.String(), t.Null()])),
    trackedDownloadStatus: t.Optional(TrackedDownloadStatusSchema),
    trackedDownloadState: t.Optional(TrackedDownloadStateSchema),
    statusMessages: t.Optional(t.Union([t.Array(TrackedDownloadStatusMessageSchema), t.Null()])),
    errorMessage: t.Optional(t.Union([t.String(), t.Null()])),
    downloadId: t.Optional(t.Union([t.String(), t.Null()])),
    protocol: t.Optional(DownloadProtocolSchema),
    downloadClient: t.Optional(t.Union([t.String(), t.Null()])),
    downloadClientHasPostImportCategory: t.Optional(t.Boolean()),
    indexer: t.Optional(t.Union([t.String(), t.Null()])),
    outputPath: t.Optional(t.Union([t.String(), t.Null()])),
    trackFileCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    trackHasFileCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    downloadForced: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const QueueResourcePagingResourceSchema = t.Object(
  {
    page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sortKey: t.Optional(t.Union([t.String(), t.Null()])),
    sortDirection: t.Optional(SortDirectionSchema),
    totalRecords: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    records: t.Optional(t.Union([t.Array(QueueResourceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const QueueStatusResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    totalCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    unknownCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    errors: t.Optional(t.Boolean()),
    warnings: t.Optional(t.Boolean()),
    unknownErrors: t.Optional(t.Boolean()),
    unknownWarnings: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ReleaseProfileResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    enabled: t.Optional(t.Boolean()),
    required: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    ignored: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    indexerId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    tags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const ReleaseResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    guid: t.Optional(t.Union([t.String(), t.Null()])),
    quality: t.Optional(QualityModelSchema),
    qualityWeight: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    age: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ageHours: t.Optional(t.Number({ format: 'double' })),
    ageMinutes: t.Optional(t.Number({ format: 'double' })),
    size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    indexerId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    indexer: t.Optional(t.Union([t.String(), t.Null()])),
    releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
    subGroup: t.Optional(t.Union([t.String(), t.Null()])),
    releaseHash: t.Optional(t.Union([t.String(), t.Null()])),
    title: t.Optional(t.Union([t.String(), t.Null()])),
    discography: t.Optional(t.Boolean()),
    sceneSource: t.Optional(t.Boolean()),
    airDate: t.Optional(t.Union([t.String(), t.Null()])),
    artistName: t.Optional(t.Union([t.String(), t.Null()])),
    albumTitle: t.Optional(t.Union([t.String(), t.Null()])),
    approved: t.Optional(t.Boolean()),
    temporarilyRejected: t.Optional(t.Boolean()),
    rejected: t.Optional(t.Boolean()),
    rejections: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    publishDate: t.Optional(t.Date()),
    commentUrl: t.Optional(t.Union([t.String(), t.Null()])),
    downloadUrl: t.Optional(t.Union([t.String(), t.Null()])),
    infoUrl: t.Optional(t.Union([t.String(), t.Null()])),
    downloadAllowed: t.Optional(t.Boolean()),
    releaseWeight: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    customFormats: t.Optional(t.Union([t.Array(CustomFormatResourceSchema), t.Null()])),
    customFormatScore: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    magnetUrl: t.Optional(t.Union([t.String(), t.Null()])),
    infoHash: t.Optional(t.Union([t.String(), t.Null()])),
    seeders: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    leechers: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    protocol: t.Optional(DownloadProtocolSchema),
    indexerFlags: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    artistId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    albumId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    downloadClientId: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    downloadClient: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RemotePathMappingResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    host: t.Optional(t.Union([t.String(), t.Null()])),
    remotePath: t.Optional(t.Union([t.String(), t.Null()])),
    localPath: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RenameTrackResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    artistId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    albumId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    trackNumbers: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    trackFileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    existingPath: t.Optional(t.Union([t.String(), t.Null()])),
    newPath: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const TagDifferenceSchema = t.Object(
  {
    field: t.Optional(t.Union([t.String(), t.Null()])),
    oldValue: t.Optional(t.Union([t.String(), t.Null()])),
    newValue: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const RetagTrackResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    artistId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    albumId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    trackNumbers: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    trackFileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    changes: t.Optional(t.Union([t.Array(TagDifferenceSchema), t.Null()])),
  },
  { additionalProperties: false },
)

export const RootFolderResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    path: t.Optional(t.Union([t.String(), t.Null()])),
    defaultMetadataProfileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    defaultQualityProfileId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    defaultMonitorOption: t.Optional(MonitorTypesSchema),
    defaultNewItemMonitorOption: t.Optional(NewItemMonitorTypesSchema),
    defaultTags: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
          uniqueItems: true,
        }),
        t.Null(),
      ]),
    ),
    accessible: t.Optional(t.Boolean()),
    freeSpace: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    totalSpace: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
  },
  { additionalProperties: false },
)

export const RuntimeModeSchema = t.UnionEnum(['console', 'service', 'tray'], { default: undefined })

export const SearchResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    foreignId: t.Optional(t.Union([t.String(), t.Null()])),
    artist: t.Optional(ArtistResourceSchema),
    album: t.Optional(AlbumResourceSchema),
  },
  { additionalProperties: false },
)

export const SystemResourceSchema = t.Object(
  {
    appName: t.Optional(t.Union([t.String(), t.Null()])),
    instanceName: t.Optional(t.Union([t.String(), t.Null()])),
    version: t.Optional(t.Union([t.String(), t.Null()])),
    buildTime: t.Optional(t.Date()),
    isDebug: t.Optional(t.Boolean()),
    isProduction: t.Optional(t.Boolean()),
    isAdmin: t.Optional(t.Boolean()),
    isUserInteractive: t.Optional(t.Boolean()),
    startupPath: t.Optional(t.Union([t.String(), t.Null()])),
    appData: t.Optional(t.Union([t.String(), t.Null()])),
    osName: t.Optional(t.Union([t.String(), t.Null()])),
    osVersion: t.Optional(t.Union([t.String(), t.Null()])),
    isNetCore: t.Optional(t.Boolean()),
    isLinux: t.Optional(t.Boolean()),
    isOsx: t.Optional(t.Boolean()),
    isWindows: t.Optional(t.Boolean()),
    isDocker: t.Optional(t.Boolean()),
    mode: t.Optional(RuntimeModeSchema),
    branch: t.Optional(t.Union([t.String(), t.Null()])),
    databaseType: t.Optional(DatabaseTypeSchema),
    databaseVersion: t.Optional(t.Union([t.String(), t.Null()])),
    authentication: t.Optional(AuthenticationTypeSchema),
    migrationVersion: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    urlBase: t.Optional(t.Union([t.String(), t.Null()])),
    runtimeVersion: t.Optional(t.Union([t.String(), t.Null()])),
    runtimeName: t.Optional(t.Union([t.String(), t.Null()])),
    startTime: t.Optional(t.Date()),
    packageVersion: t.Optional(t.Union([t.String(), t.Null()])),
    packageAuthor: t.Optional(t.Union([t.String(), t.Null()])),
    packageUpdateMechanism: t.Optional(UpdateMechanismSchema),
    packageUpdateMechanismMessage: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const TagDetailsResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    label: t.Optional(t.Union([t.String(), t.Null()])),
    delayProfileIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    importListIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    notificationIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    restrictionIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    indexerIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    downloadClientIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    autoTagIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    artistIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const TagResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    label: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const TaskResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    name: t.Optional(t.Union([t.String(), t.Null()])),
    taskName: t.Optional(t.Union([t.String(), t.Null()])),
    interval: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    lastExecution: t.Optional(t.Date()),
    lastStartTime: t.Optional(t.Date()),
    nextExecution: t.Optional(t.Date()),
    lastDuration: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const TrackFileListResourceSchema = t.Object(
  {
    trackFileIds: t.Optional(
      t.Union([
        t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
        t.Null(),
      ]),
    ),
    quality: t.Optional(QualityModelSchema),
    sceneName: t.Optional(t.Union([t.String(), t.Null()])),
    releaseGroup: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UiConfigResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    firstDayOfWeek: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    calendarWeekColumnHeader: t.Optional(t.Union([t.String(), t.Null()])),
    shortDateFormat: t.Optional(t.Union([t.String(), t.Null()])),
    longDateFormat: t.Optional(t.Union([t.String(), t.Null()])),
    timeFormat: t.Optional(t.Union([t.String(), t.Null()])),
    showRelativeDates: t.Optional(t.Boolean()),
    enableColorImpairedMode: t.Optional(t.Boolean()),
    uiLanguage: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    expandAlbumByDefault: t.Optional(t.Boolean()),
    expandSingleByDefault: t.Optional(t.Boolean()),
    expandEPByDefault: t.Optional(t.Boolean()),
    expandBroadcastByDefault: t.Optional(t.Boolean()),
    expandOtherByDefault: t.Optional(t.Boolean()),
    theme: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateChangesSchema = t.Object(
  {
    new: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    fixed: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  { additionalProperties: false },
)

export const UpdateResourceSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    version: t.Optional(t.Union([t.String(), t.Null()])),
    branch: t.Optional(t.Union([t.String(), t.Null()])),
    releaseDate: t.Optional(t.Date()),
    fileName: t.Optional(t.Union([t.String(), t.Null()])),
    url: t.Optional(t.Union([t.String(), t.Null()])),
    installed: t.Optional(t.Boolean()),
    installedOn: t.Optional(t.Union([t.Date(), t.Null()])),
    installable: t.Optional(t.Boolean()),
    latest: t.Optional(t.Boolean()),
    changes: t.Optional(UpdateChangesSchema),
    hash: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)
