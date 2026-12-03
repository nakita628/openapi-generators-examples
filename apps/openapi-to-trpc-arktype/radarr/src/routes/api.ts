import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddMovieOptionsSchema,
  AlternativeTitleResourceSchema,
  ApiInfoResourceSchema,
  AuthenticationRequiredTypeSchema,
  AuthenticationTypeSchema,
  AutoTaggingResourceSchema,
  AutoTaggingSpecificationSchemaSchema,
  BackupResourceSchema,
  BackupRestoreResourceSchema,
  BlocklistBulkResourceSchema,
  BlocklistResourcePagingResourceSchema,
  BlocklistResourceSchema,
  CertificateValidationTypeSchema,
  CollectionMovieResourceSchema,
  CollectionResourceSchema,
  CollectionUpdateResourceSchema,
  ColonReplacementFormatSchema,
  CommandResourceSchema,
  CreditResourceSchema,
  CustomFilterResourceSchema,
  CustomFormatBulkResourceSchema,
  CustomFormatResourceSchema,
  CustomFormatSpecificationSchemaSchema,
  DelayProfileResourceSchema,
  DiskSpaceResourceSchema,
  DownloadClientBulkResourceSchema,
  DownloadClientConfigResourceSchema,
  DownloadClientResourceSchema,
  DownloadProtocolSchema,
  ExtraFileResourceSchema,
  FieldSchema,
  FileDateTypeSchema,
  FileSystemMediaFileResourceSchema,
  FileSystemResultSchema,
  FileSystemTypeResourceSchema,
  HealthResourceSchema,
  HistoryResourcePagingResourceSchema,
  HistoryResourceSchema,
  HostConfigResourceSchema,
  ImportListBulkResourceSchema,
  ImportListConfigResourceSchema,
  ImportListExclusionBulkResourceSchema,
  ImportListExclusionResourcePagingResourceSchema,
  ImportListExclusionResourceSchema,
  ImportListMoviesResourceSchema,
  ImportListResourceSchema,
  ImportListTypeSchema,
  IndexerBulkResourceSchema,
  IndexerConfigResourceSchema,
  IndexerFlagResourceSchema,
  IndexerResourceSchema,
  LanguageResourceSchema,
  LanguageSchema,
  LocalizationLanguageResourceSchema,
  LogFileResourceSchema,
  LogResourcePagingResourceSchema,
  ManualImportReprocessResourceSchema,
  ManualImportResourceSchema,
  MediaCoverSchema,
  MediaInfoResourceSchema,
  MediaManagementConfigResourceSchema,
  MetadataConfigResourceSchema,
  MetadataResourceSchema,
  MonitorTypesSchema,
  MovieCollectionResourceSchema,
  MovieEditorResourceSchema,
  MovieFileListResourceSchema,
  MovieFileResourceSchema,
  MovieFolderResourceSchema,
  MovieHistoryEventTypeSchema,
  MovieResourcePagingResourceSchema,
  MovieResourceSchema,
  MovieRuntimeFormatTypeSchema,
  MovieStatisticsResourceSchema,
  MovieStatusTypeSchema,
  NamingConfigResourceSchema,
  NamingExampleResourceSchema,
  NotificationResourceSchema,
  ParseResourceSchema,
  ProfileFormatItemResourceSchema,
  ProperDownloadTypesSchema,
  ProviderMessageSchema,
  ProviderTestAllResultSchema,
  ProxyTypeSchema,
  QualityDefinitionLimitsResourceSchema,
  QualityDefinitionResourceSchema,
  QualityModelSchema,
  QualityProfileQualityItemResourceSchema,
  QualityProfileResourceSchema,
  QualitySchema,
  QueueBulkResourceSchema,
  QueueResourcePagingResourceSchema,
  QueueResourceSchema,
  QueueStatusResourceSchema,
  QueueStatusSchema,
  RatingsSchema,
  ReleaseProfileResourceSchema,
  ReleaseResourceSchema,
  RemotePathMappingResourceSchema,
  RenameMovieResourceSchema,
  RescanAfterRefreshTypeSchema,
  RootFolderResourceSchema,
  SortDirectionSchema,
  SystemResourceSchema,
  SystemRestartResourceSchema,
  SystemShutdownResourceSchema,
  TMDbCountryCodeSchema,
  TagDetailsResourceSchema,
  TagResourceSchema,
  TaskResourceSchema,
  UiConfigResourceSchema,
  UpdateMechanismSchema,
  UpdateResourceSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV3Alttitle: t.procedure
    .input(
      type({
        'movieId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'movieMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(AlternativeTitleResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AlttitleId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(AlternativeTitleResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApi: t.procedure.output(ApiInfoResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Autotagging: t.procedure.output(type(AutoTaggingResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Autotagging: t.procedure
    .input(AutoTaggingResourceSchema)
    .output(AutoTaggingResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AutotaggingId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(AutoTaggingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3AutotaggingId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': 'string | null',
        'removeTagsAutomatically?': 'boolean',
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'specifications?': type(type(AutoTaggingSpecificationSchemaSchema).array()).or('null'),
      }),
    )
    .output(AutoTaggingResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3AutotaggingId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3AutotaggingSchema: t.procedure
    .output(type(AutoTaggingSpecificationSchemaSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3SystemBackup: t.procedure.output(type(BackupResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV3SystemBackupId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3SystemBackupRestoreId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(BackupRestoreResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3SystemBackupRestoreUpload: t.procedure
    .output(BackupRestoreResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Blocklist: t.procedure
    .input(
      type({
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sortKey?': 'string',
        'sortDirection?': SortDirectionSchema,
        'movieIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'protocols?': type(DownloadProtocolSchema).array(),
      }),
    )
    .output(BlocklistResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3BlocklistMovie: t.procedure
    .input(type({ 'movieId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(BlocklistResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3BlocklistId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3BlocklistBulk: t.procedure
    .input(BlocklistBulkResourceSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Calendar: t.procedure
    .input(
      type({
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'unmonitored?': 'boolean',
        'tags?': 'string',
      }),
    )
    .output(type(MovieResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Collection: t.procedure
    .input(type({ 'tmdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(CollectionResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3Collection: t.procedure
    .input(CollectionUpdateResourceSchema)
    .output(type(CollectionResourceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3CollectionId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(CollectionResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3CollectionId: t.procedure
    .input(
      type({
        id: 'string',
        'title?': 'string | null',
        'sortTitle?': 'string | null',
        'tmdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'images?': type(type(MediaCoverSchema).array()).or('null'),
        'overview?': 'string | null',
        'monitored?': 'boolean',
        'rootFolderPath?': 'string | null',
        'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'searchOnAdd?': 'boolean',
        'minimumAvailability?': MovieStatusTypeSchema,
        'movies?': type(type(CollectionMovieResourceSchema).array()).or('null'),
        'missingMovies?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
      }),
    )
    .output(CollectionResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Command: t.procedure.output(type(CommandResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Command: t.procedure
    .input(CommandResourceSchema)
    .output(CommandResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3CommandId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(CommandResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3CommandId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Credit: t.procedure
    .input(
      type({
        'movieId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'movieMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(CreditResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3CreditId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(CreditResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Customfilter: t.procedure.output(type(CustomFilterResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Customfilter: t.procedure
    .input(CustomFilterResourceSchema)
    .output(CustomFilterResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3CustomfilterId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(CustomFilterResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3CustomfilterId: t.procedure
    .input(
      type({
        id: 'string',
        'type?': 'string | null',
        'label?': 'string | null',
        'filters?': type(type(type({ '[string]': 'unknown' })).array()).or('null'),
      }),
    )
    .output(CustomFilterResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3CustomfilterId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Customformat: t.procedure.output(type(CustomFormatResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Customformat: t.procedure
    .input(CustomFormatResourceSchema)
    .output(CustomFormatResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3CustomformatId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(CustomFormatResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3CustomformatId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': 'string | null',
        'includeCustomFormatWhenRenaming?': 'boolean | null',
        'specifications?': type(type(CustomFormatSpecificationSchemaSchema).array()).or('null'),
      }),
    )
    .output(CustomFormatResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3CustomformatId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3CustomformatBulk: t.procedure
    .input(CustomFormatBulkResourceSchema)
    .output(type(CustomFormatResourceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3CustomformatBulk: t.procedure
    .input(CustomFormatBulkResourceSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3CustomformatSchema: t.procedure
    .output(type(CustomFormatSpecificationSchemaSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3WantedCutoff: t.procedure
    .input(
      type({
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sortKey?': 'string',
        'sortDirection?': SortDirectionSchema,
        'monitored?': 'boolean',
      }),
    )
    .output(MovieResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Delayprofile: t.procedure.output(type(DelayProfileResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Delayprofile: t.procedure
    .input(DelayProfileResourceSchema)
    .output(DelayProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3DelayprofileId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(DelayProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3DelayprofileId: t.procedure
    .input(
      type({
        id: 'string',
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
      }),
    )
    .output(DelayProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3DelayprofileId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3DelayprofileReorderId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(DelayProfileResourceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Diskspace: t.procedure.output(type(DiskSpaceResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Downloadclient: t.procedure
    .output(type(DownloadClientResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Downloadclient: t.procedure
    .input(
      type({
        'forceSave?': 'boolean',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string | null',
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': 'string | null',
        'implementation?': 'string | null',
        'configContract?': 'string | null',
        'infoLink?': 'string | null',
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(DownloadClientResourceSchema).array()).or('null'),
        'enable?': 'boolean',
        'protocol?': DownloadProtocolSchema,
        'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'removeCompletedDownloads?': 'boolean',
        'removeFailedDownloads?': 'boolean',
      }),
    )
    .output(DownloadClientResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3DownloadclientId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(DownloadClientResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3DownloadclientId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'forceSave?': 'boolean',
        'name?': 'string | null',
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': 'string | null',
        'implementation?': 'string | null',
        'configContract?': 'string | null',
        'infoLink?': 'string | null',
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(DownloadClientResourceSchema).array()).or('null'),
        'enable?': 'boolean',
        'protocol?': DownloadProtocolSchema,
        'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'removeCompletedDownloads?': 'boolean',
        'removeFailedDownloads?': 'boolean',
      }),
    )
    .output(DownloadClientResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3DownloadclientId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3DownloadclientBulk: t.procedure
    .input(DownloadClientBulkResourceSchema)
    .output(type(DownloadClientResourceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3DownloadclientBulk: t.procedure
    .input(DownloadClientBulkResourceSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3DownloadclientSchema: t.procedure
    .output(type(DownloadClientResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3DownloadclientTest: t.procedure
    .input(
      type({
        'forceTest?': 'boolean',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string | null',
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': 'string | null',
        'implementation?': 'string | null',
        'configContract?': 'string | null',
        'infoLink?': 'string | null',
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(DownloadClientResourceSchema).array()).or('null'),
        'enable?': 'boolean',
        'protocol?': DownloadProtocolSchema,
        'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'removeCompletedDownloads?': 'boolean',
        'removeFailedDownloads?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3DownloadclientTestall: t.procedure
    .output(type(ProviderTestAllResultSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3DownloadclientActionName: t.procedure
    .input(
      type({
        name: 'string',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': 'string | null',
        'implementation?': 'string | null',
        'configContract?': 'string | null',
        'infoLink?': 'string | null',
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(DownloadClientResourceSchema).array()).or('null'),
        'enable?': 'boolean',
        'protocol?': DownloadProtocolSchema,
        'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'removeCompletedDownloads?': 'boolean',
        'removeFailedDownloads?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigDownloadclient: t.procedure.output(DownloadClientConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3ConfigDownloadclientId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(DownloadClientConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigDownloadclientId: t.procedure
    .input(
      type({
        id: 'string',
        'downloadClientWorkingFolders?': 'string | null',
        'enableCompletedDownloadHandling?': 'boolean',
        'checkForFinishedDownloadInterval?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'autoRedownloadFailed?': 'boolean',
        'autoRedownloadFailedFromInteractiveSearch?': 'boolean',
      }),
    )
    .output(DownloadClientConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Extrafile: t.procedure
    .input(type({ 'movieId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(ExtraFileResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Filesystem: t.procedure
    .input(
      type({
        'path?': 'string',
        'includeFiles?': 'boolean',
        'allowFoldersWithoutTrailingSlashes?': 'boolean',
      }),
    )
    .output(FileSystemResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3FilesystemType: t.procedure
    .input(type({ 'path?': 'string' }))
    .output(FileSystemTypeResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3FilesystemMediafiles: t.procedure
    .input(type({ 'path?': 'string' }))
    .output(type(FileSystemMediaFileResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Health: t.procedure.output(type(HealthResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3History: t.procedure
    .input(
      type({
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sortKey?': 'string',
        'sortDirection?': SortDirectionSchema,
        'includeMovie?': 'boolean',
        'eventType?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'downloadId?': 'string',
        'movieIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'languages?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'quality?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
      }),
    )
    .output(HistoryResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3HistorySince: t.procedure
    .input(
      type({
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'eventType?': MovieHistoryEventTypeSchema,
        'includeMovie?': 'boolean',
      }),
    )
    .output(type(HistoryResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3HistoryMovie: t.procedure
    .input(
      type({
        'movieId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'eventType?': MovieHistoryEventTypeSchema,
        'includeMovie?': 'boolean',
      }),
    )
    .output(type(HistoryResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3HistoryFailedId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigHost: t.procedure.output(HostConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3ConfigHostId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(HostConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigHostId: t.procedure
    .input(
      type({
        id: 'string',
        'bindAddress?': 'string | null',
        'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sslPort?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'enableSsl?': 'boolean',
        'launchBrowser?': 'boolean',
        'authenticationMethod?': AuthenticationTypeSchema,
        'authenticationRequired?': AuthenticationRequiredTypeSchema,
        'allowedHosts?': 'string | null',
        'analyticsEnabled?': 'boolean',
        'username?': 'string | null',
        'password?': 'string | null',
        'passwordConfirmation?': 'string | null',
        'oidcAuthority?': 'string | null',
        'oidcClientId?': 'string | null',
        'oidcClientSecret?': 'string | null',
        'oidcUserIdentifier?': 'string | null',
        'oidcScopes?': 'string | null',
        'logLevel?': 'string | null',
        'logSizeLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'consoleLogLevel?': 'string | null',
        'branch?': 'string | null',
        'apiKey?': 'string | null',
        'sslCertPath?': 'string | null',
        'sslKeyPath?': 'string | null',
        'sslCertPassword?': 'string | null',
        'urlBase?': 'string | null',
        'trustedNetworks?': 'string | null',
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
      }),
    )
    .output(HostConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Importlist: t.procedure.output(type(ImportListResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Importlist: t.procedure
    .input(
      type({
        'forceSave?': 'boolean',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string | null',
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': 'string | null',
        'implementation?': 'string | null',
        'configContract?': 'string | null',
        'infoLink?': 'string | null',
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(ImportListResourceSchema).array()).or('null'),
        'enabled?': 'boolean',
        'enableAuto?': 'boolean',
        'monitor?': MonitorTypesSchema,
        'rootFolderPath?': 'string | null',
        'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'searchOnAdd?': 'boolean',
        'minimumAvailability?': MovieStatusTypeSchema,
        'listType?': ImportListTypeSchema,
        'listOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minRefreshInterval?': 'string',
      }),
    )
    .output(ImportListResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ImportlistId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ImportListResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ImportlistId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'forceSave?': 'boolean',
        'name?': 'string | null',
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': 'string | null',
        'implementation?': 'string | null',
        'configContract?': 'string | null',
        'infoLink?': 'string | null',
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(ImportListResourceSchema).array()).or('null'),
        'enabled?': 'boolean',
        'enableAuto?': 'boolean',
        'monitor?': MonitorTypesSchema,
        'rootFolderPath?': 'string | null',
        'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'searchOnAdd?': 'boolean',
        'minimumAvailability?': MovieStatusTypeSchema,
        'listType?': ImportListTypeSchema,
        'listOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minRefreshInterval?': 'string',
      }),
    )
    .output(ImportListResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3ImportlistId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ImportlistBulk: t.procedure
    .input(ImportListBulkResourceSchema)
    .output(type(ImportListResourceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3ImportlistBulk: t.procedure
    .input(ImportListBulkResourceSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ImportlistSchema: t.procedure.output(type(ImportListResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3ImportlistTest: t.procedure
    .input(
      type({
        'forceTest?': 'boolean',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string | null',
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': 'string | null',
        'implementation?': 'string | null',
        'configContract?': 'string | null',
        'infoLink?': 'string | null',
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(ImportListResourceSchema).array()).or('null'),
        'enabled?': 'boolean',
        'enableAuto?': 'boolean',
        'monitor?': MonitorTypesSchema,
        'rootFolderPath?': 'string | null',
        'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'searchOnAdd?': 'boolean',
        'minimumAvailability?': MovieStatusTypeSchema,
        'listType?': ImportListTypeSchema,
        'listOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minRefreshInterval?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3ImportlistTestall: t.procedure
    .output(type(ProviderTestAllResultSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3ImportlistActionName: t.procedure
    .input(
      type({
        name: 'string',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': 'string | null',
        'implementation?': 'string | null',
        'configContract?': 'string | null',
        'infoLink?': 'string | null',
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(ImportListResourceSchema).array()).or('null'),
        'enabled?': 'boolean',
        'enableAuto?': 'boolean',
        'monitor?': MonitorTypesSchema,
        'rootFolderPath?': 'string | null',
        'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'searchOnAdd?': 'boolean',
        'minimumAvailability?': MovieStatusTypeSchema,
        'listType?': ImportListTypeSchema,
        'listOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minRefreshInterval?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigImportlist: t.procedure.output(ImportListConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3ConfigImportlistId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ImportListConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigImportlistId: t.procedure
    .input(type({ id: 'string', 'listSyncLevel?': 'string | null' }))
    .output(ImportListConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Exclusions: t.procedure
    .output(type(ImportListExclusionResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Exclusions: t.procedure
    .input(ImportListExclusionResourceSchema)
    .output(ImportListExclusionResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ExclusionsPaged: t.procedure
    .input(
      type({
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sortKey?': 'string',
        'sortDirection?': SortDirectionSchema,
      }),
    )
    .output(ImportListExclusionResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ExclusionsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ImportListExclusionResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ExclusionsId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': 'string | null',
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': 'string | null',
        'implementation?': 'string | null',
        'configContract?': 'string | null',
        'infoLink?': 'string | null',
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(ImportListExclusionResourceSchema).array()).or('null'),
        'tmdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'movieTitle?': 'string | null',
        'movieYear?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ImportListExclusionResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3ExclusionsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3ExclusionsBulk: t.procedure
    .input(type(ImportListExclusionResourceSchema).array())
    .output(type(ImportListExclusionResourceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3ExclusionsBulk: t.procedure
    .input(ImportListExclusionBulkResourceSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ImportlistMovie: t.procedure
    .input(
      type({
        'includeRecommendations?': 'boolean',
        'includeTrending?': 'boolean',
        'includePopular?': 'boolean',
      }),
    )
    .output(type(ImportListMoviesResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3ImportlistMovie: t.procedure
    .input(type(MovieResourceSchema).array())
    .output(type(MovieResourceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Indexer: t.procedure.output(type(IndexerResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Indexer: t.procedure
    .input(
      type({
        'forceSave?': 'boolean',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string | null',
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': 'string | null',
        'implementation?': 'string | null',
        'configContract?': 'string | null',
        'infoLink?': 'string | null',
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(IndexerResourceSchema).array()).or('null'),
        'enableRss?': 'boolean',
        'enableAutomaticSearch?': 'boolean',
        'enableInteractiveSearch?': 'boolean',
        'supportsRss?': 'boolean',
        'supportsSearch?': 'boolean',
        'protocol?': DownloadProtocolSchema,
        'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'downloadClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(IndexerResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3IndexerId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(IndexerResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3IndexerId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'forceSave?': 'boolean',
        'name?': 'string | null',
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': 'string | null',
        'implementation?': 'string | null',
        'configContract?': 'string | null',
        'infoLink?': 'string | null',
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(IndexerResourceSchema).array()).or('null'),
        'enableRss?': 'boolean',
        'enableAutomaticSearch?': 'boolean',
        'enableInteractiveSearch?': 'boolean',
        'supportsRss?': 'boolean',
        'supportsSearch?': 'boolean',
        'protocol?': DownloadProtocolSchema,
        'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'downloadClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(IndexerResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3IndexerId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3IndexerBulk: t.procedure
    .input(IndexerBulkResourceSchema)
    .output(type(IndexerResourceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3IndexerBulk: t.procedure
    .input(IndexerBulkResourceSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3IndexerSchema: t.procedure.output(type(IndexerResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3IndexerTest: t.procedure
    .input(
      type({
        'forceTest?': 'boolean',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string | null',
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': 'string | null',
        'implementation?': 'string | null',
        'configContract?': 'string | null',
        'infoLink?': 'string | null',
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(IndexerResourceSchema).array()).or('null'),
        'enableRss?': 'boolean',
        'enableAutomaticSearch?': 'boolean',
        'enableInteractiveSearch?': 'boolean',
        'supportsRss?': 'boolean',
        'supportsSearch?': 'boolean',
        'protocol?': DownloadProtocolSchema,
        'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'downloadClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3IndexerTestall: t.procedure
    .output(type(ProviderTestAllResultSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3IndexerActionName: t.procedure
    .input(
      type({
        name: 'string',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': 'string | null',
        'implementation?': 'string | null',
        'configContract?': 'string | null',
        'infoLink?': 'string | null',
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(IndexerResourceSchema).array()).or('null'),
        'enableRss?': 'boolean',
        'enableAutomaticSearch?': 'boolean',
        'enableInteractiveSearch?': 'boolean',
        'supportsRss?': 'boolean',
        'supportsSearch?': 'boolean',
        'protocol?': DownloadProtocolSchema,
        'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'downloadClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigIndexer: t.procedure.output(IndexerConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3ConfigIndexerId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(IndexerConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigIndexerId: t.procedure
    .input(
      type({
        id: 'string',
        'minimumAge?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maximumSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'retention?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'rssSyncInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'preferIndexerFlags?': 'boolean',
        'availabilityDelay?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'allowHardcodedSubs?': 'boolean',
        'whitelistedHardcodedSubs?': 'string | null',
      }),
    )
    .output(IndexerConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Indexerflag: t.procedure.output(type(IndexerFlagResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Language: t.procedure.output(type(LanguageResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3LanguageId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(LanguageResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Localization: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3LocalizationLanguage: t.procedure.output(LocalizationLanguageResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Log: t.procedure
    .input(
      type({
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sortKey?': 'string',
        'sortDirection?': SortDirectionSchema,
        'level?': 'string',
      }),
    )
    .output(LogResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3LogFile: t.procedure.output(type(LogFileResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3LogFileFilename: t.procedure
    .input(type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Manualimport: t.procedure
    .input(
      type({
        'folder?': 'string',
        'downloadId?': 'string',
        'movieId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filterExistingFiles?': 'boolean',
      }),
    )
    .output(type(ManualImportResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Manualimport: t.procedure
    .input(type(ManualImportReprocessResourceSchema).array())
    .output(type(ManualImportReprocessResourceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MediacoverMovieIdFilename: t.procedure
    .input(
      type({
        movieId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        filename: type('string').and(/(.+)\.(jpg|png|gif)/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigMediamanagement: t.procedure
    .output(MediaManagementConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigMediamanagementId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(MediaManagementConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigMediamanagementId: t.procedure
    .input(
      type({
        id: 'string',
        'autoUnmonitorPreviouslyDownloadedMovies?': 'boolean',
        'recycleBin?': 'string | null',
        'recycleBinCleanupDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'downloadPropersAndRepacks?': ProperDownloadTypesSchema,
        'createEmptyMovieFolders?': 'boolean',
        'deleteEmptyFolders?': 'boolean',
        'fileDate?': FileDateTypeSchema,
        'rescanAfterRefresh?': RescanAfterRefreshTypeSchema,
        'autoRenameFolders?': 'boolean',
        'pathsDefaultStatic?': 'boolean',
        'setPermissionsLinux?': 'boolean',
        'chmodFolder?': 'string | null',
        'chownGroup?': 'string | null',
        'skipFreeSpaceCheckWhenImporting?': 'boolean',
        'minimumFreeSpaceWhenImporting?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'copyUsingHardlinks?': 'boolean',
        'useScriptImport?': 'boolean',
        'scriptImportPath?': 'string | null',
        'importExtraFiles?': 'boolean',
        'extraFileExtensions?': 'string | null',
        'enableMediaInfo?': 'boolean',
      }),
    )
    .output(MediaManagementConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Metadata: t.procedure.output(type(MetadataResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Metadata: t.procedure
    .input(
      type({
        'forceSave?': 'boolean',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string | null',
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': 'string | null',
        'implementation?': 'string | null',
        'configContract?': 'string | null',
        'infoLink?': 'string | null',
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(MetadataResourceSchema).array()).or('null'),
        'enable?': 'boolean',
      }),
    )
    .output(MetadataResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MetadataId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(MetadataResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3MetadataId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'forceSave?': 'boolean',
        'name?': 'string | null',
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': 'string | null',
        'implementation?': 'string | null',
        'configContract?': 'string | null',
        'infoLink?': 'string | null',
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(MetadataResourceSchema).array()).or('null'),
        'enable?': 'boolean',
      }),
    )
    .output(MetadataResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3MetadataId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MetadataSchema: t.procedure.output(type(MetadataResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3MetadataTest: t.procedure
    .input(
      type({
        'forceTest?': 'boolean',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string | null',
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': 'string | null',
        'implementation?': 'string | null',
        'configContract?': 'string | null',
        'infoLink?': 'string | null',
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(MetadataResourceSchema).array()).or('null'),
        'enable?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3MetadataTestall: t.procedure
    .output(type(ProviderTestAllResultSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3MetadataActionName: t.procedure
    .input(
      type({
        name: 'string',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': 'string | null',
        'implementation?': 'string | null',
        'configContract?': 'string | null',
        'infoLink?': 'string | null',
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(MetadataResourceSchema).array()).or('null'),
        'enable?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigMetadata: t.procedure.output(MetadataConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3ConfigMetadataId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(MetadataConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigMetadataId: t.procedure
    .input(type({ id: 'string', 'certificationCountry?': TMDbCountryCodeSchema }))
    .output(MetadataConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3WantedMissing: t.procedure
    .input(
      type({
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sortKey?': 'string',
        'sortDirection?': SortDirectionSchema,
        'monitored?': 'boolean',
      }),
    )
    .output(MovieResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Movie: t.procedure
    .input(
      type({
        'tmdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'excludeLocalCovers?': 'boolean',
        'languageId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(MovieResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Movie: t.procedure
    .input(MovieResourceSchema)
    .output(MovieResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MovieId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(MovieResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3MovieId: t.procedure
    .input(
      type({
        'moveFiles?': 'boolean',
        id: 'string',
        'title?': 'string | null',
        'originalTitle?': 'string | null',
        'originalLanguage?': LanguageSchema,
        'alternateTitles?': type(type(AlternativeTitleResourceSchema).array()).or('null'),
        'secondaryYear?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'secondaryYearSourceId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sortTitle?': 'string | null',
        'sizeOnDisk?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'status?': MovieStatusTypeSchema,
        'overview?': 'string | null',
        'inCinemas?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'physicalRelease?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'digitalRelease?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'releaseDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'physicalReleaseNote?': 'string | null',
        'images?': type(type(MediaCoverSchema).array()).or('null'),
        'website?': 'string | null',
        'remotePoster?': 'string | null',
        'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'youTubeTrailerId?': 'string | null',
        'studio?': 'string | null',
        'path?': 'string | null',
        'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'hasFile?': 'boolean | null',
        'movieFileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'monitored?': 'boolean',
        'minimumAvailability?': MovieStatusTypeSchema,
        'isAvailable?': 'boolean',
        'folderName?': 'string | null',
        'runtime?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cleanTitle?': 'string | null',
        'imdbId?': 'string | null',
        'tmdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'titleSlug?': 'string | null',
        'rootFolderPath?': 'string | null',
        'folder?': 'string | null',
        'certification?': 'string | null',
        'genres?': 'string[] | null',
        'keywords?': 'string[] | null',
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'added?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'addOptions?': AddMovieOptionsSchema,
        'ratings?': RatingsSchema,
        'movieFile?': MovieFileResourceSchema,
        'collection?': MovieCollectionResourceSchema,
        'popularity?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'lastSearchTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'statistics?': MovieStatisticsResourceSchema,
      }),
    )
    .output(MovieResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3MovieId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'deleteFiles?': 'boolean',
        'addImportExclusion?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3MovieEditor: t.procedure
    .input(MovieEditorResourceSchema)
    .output(type(MovieResourceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3MovieEditor: t.procedure
    .input(MovieEditorResourceSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Moviefile: t.procedure
    .input(
      type({
        'movieId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'movieFileIds?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
      }),
    )
    .output(type(MovieFileResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MoviefileId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(MovieFileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3MoviefileId: t.procedure
    .input(
      type({
        id: 'string',
        'movieId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'relativePath?': 'string | null',
        'path?': 'string | null',
        'size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'dateAdded?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'sceneName?': 'string | null',
        'releaseGroup?': 'string | null',
        'edition?': 'string | null',
        'languages?': type(type(LanguageSchema).array()).or('null'),
        'quality?': QualityModelSchema,
        'customFormats?': type(type(CustomFormatResourceSchema).array()).or('null'),
        'customFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'indexerFlags?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'mediaInfo?': MediaInfoResourceSchema,
        'originalFilePath?': 'string | null',
        'qualityCutoffNotMet?': 'boolean',
      }),
    )
    .output(MovieFileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3MoviefileId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3MoviefileEditor: t.procedure
    .input(MovieFileListResourceSchema)
    .output(type(MovieFileResourceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3MoviefileBulk: t.procedure
    .input(type(MovieFileResourceSchema).array())
    .output(type(MovieFileResourceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3MoviefileBulk: t.procedure
    .input(MovieFileListResourceSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MovieIdFolder: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(MovieFolderResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3MovieImport: t.procedure
    .input(type(MovieResourceSchema).array())
    .output(type(MovieResourceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MovieLookupTmdb: t.procedure
    .input(type({ 'tmdbId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(MovieResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MovieLookupImdb: t.procedure
    .input(type({ 'imdbId?': 'string' }))
    .output(MovieResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3MovieLookup: t.procedure
    .input(type({ 'term?': 'string' }))
    .output(type(MovieResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigNaming: t.procedure.output(NamingConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3ConfigNamingId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(NamingConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigNamingId: t.procedure
    .input(
      type({
        id: 'string',
        'renameMovies?': 'boolean',
        'replaceIllegalCharacters?': 'boolean',
        'colonReplacementFormat?': ColonReplacementFormatSchema,
        'standardMovieFormat?': 'string | null',
        'movieFolderFormat?': 'string | null',
      }),
    )
    .output(NamingConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigNamingExamples: t.procedure
    .input(
      type({
        'renameMovies?': 'boolean',
        'replaceIllegalCharacters?': 'boolean',
        'colonReplacementFormat?': ColonReplacementFormatSchema,
        'standardMovieFormat?': 'string',
        'movieFolderFormat?': 'string',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'resourceName?': 'string',
      }),
    )
    .output(NamingExampleResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Notification: t.procedure.output(type(NotificationResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Notification: t.procedure
    .input(
      type({
        'forceSave?': 'boolean',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string | null',
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': 'string | null',
        'implementation?': 'string | null',
        'configContract?': 'string | null',
        'infoLink?': 'string | null',
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(NotificationResourceSchema).array()).or('null'),
        'link?': 'string | null',
        'onGrab?': 'boolean',
        'onDownload?': 'boolean',
        'onUpgrade?': 'boolean',
        'onRename?': 'boolean',
        'onMovieAdded?': 'boolean',
        'onMovieDelete?': 'boolean',
        'onMovieFileDelete?': 'boolean',
        'onMovieFileDeleteForUpgrade?': 'boolean',
        'onHealthIssue?': 'boolean',
        'includeHealthWarnings?': 'boolean',
        'onHealthRestored?': 'boolean',
        'onApplicationUpdate?': 'boolean',
        'onManualInteractionRequired?': 'boolean',
        'supportsOnGrab?': 'boolean',
        'supportsOnDownload?': 'boolean',
        'supportsOnUpgrade?': 'boolean',
        'supportsOnRename?': 'boolean',
        'supportsOnMovieAdded?': 'boolean',
        'supportsOnMovieDelete?': 'boolean',
        'supportsOnMovieFileDelete?': 'boolean',
        'supportsOnMovieFileDeleteForUpgrade?': 'boolean',
        'supportsOnHealthIssue?': 'boolean',
        'supportsOnHealthRestored?': 'boolean',
        'supportsOnApplicationUpdate?': 'boolean',
        'supportsOnManualInteractionRequired?': 'boolean',
        'testCommand?': 'string | null',
      }),
    )
    .output(NotificationResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3NotificationId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(NotificationResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3NotificationId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'forceSave?': 'boolean',
        'name?': 'string | null',
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': 'string | null',
        'implementation?': 'string | null',
        'configContract?': 'string | null',
        'infoLink?': 'string | null',
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(NotificationResourceSchema).array()).or('null'),
        'link?': 'string | null',
        'onGrab?': 'boolean',
        'onDownload?': 'boolean',
        'onUpgrade?': 'boolean',
        'onRename?': 'boolean',
        'onMovieAdded?': 'boolean',
        'onMovieDelete?': 'boolean',
        'onMovieFileDelete?': 'boolean',
        'onMovieFileDeleteForUpgrade?': 'boolean',
        'onHealthIssue?': 'boolean',
        'includeHealthWarnings?': 'boolean',
        'onHealthRestored?': 'boolean',
        'onApplicationUpdate?': 'boolean',
        'onManualInteractionRequired?': 'boolean',
        'supportsOnGrab?': 'boolean',
        'supportsOnDownload?': 'boolean',
        'supportsOnUpgrade?': 'boolean',
        'supportsOnRename?': 'boolean',
        'supportsOnMovieAdded?': 'boolean',
        'supportsOnMovieDelete?': 'boolean',
        'supportsOnMovieFileDelete?': 'boolean',
        'supportsOnMovieFileDeleteForUpgrade?': 'boolean',
        'supportsOnHealthIssue?': 'boolean',
        'supportsOnHealthRestored?': 'boolean',
        'supportsOnApplicationUpdate?': 'boolean',
        'supportsOnManualInteractionRequired?': 'boolean',
        'testCommand?': 'string | null',
      }),
    )
    .output(NotificationResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3NotificationId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3NotificationSchema: t.procedure
    .output(type(NotificationResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3NotificationTest: t.procedure
    .input(
      type({
        'forceTest?': 'boolean',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string | null',
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': 'string | null',
        'implementation?': 'string | null',
        'configContract?': 'string | null',
        'infoLink?': 'string | null',
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(NotificationResourceSchema).array()).or('null'),
        'link?': 'string | null',
        'onGrab?': 'boolean',
        'onDownload?': 'boolean',
        'onUpgrade?': 'boolean',
        'onRename?': 'boolean',
        'onMovieAdded?': 'boolean',
        'onMovieDelete?': 'boolean',
        'onMovieFileDelete?': 'boolean',
        'onMovieFileDeleteForUpgrade?': 'boolean',
        'onHealthIssue?': 'boolean',
        'includeHealthWarnings?': 'boolean',
        'onHealthRestored?': 'boolean',
        'onApplicationUpdate?': 'boolean',
        'onManualInteractionRequired?': 'boolean',
        'supportsOnGrab?': 'boolean',
        'supportsOnDownload?': 'boolean',
        'supportsOnUpgrade?': 'boolean',
        'supportsOnRename?': 'boolean',
        'supportsOnMovieAdded?': 'boolean',
        'supportsOnMovieDelete?': 'boolean',
        'supportsOnMovieFileDelete?': 'boolean',
        'supportsOnMovieFileDeleteForUpgrade?': 'boolean',
        'supportsOnHealthIssue?': 'boolean',
        'supportsOnHealthRestored?': 'boolean',
        'supportsOnApplicationUpdate?': 'boolean',
        'supportsOnManualInteractionRequired?': 'boolean',
        'testCommand?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3NotificationTestall: t.procedure
    .output(type(ProviderTestAllResultSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3NotificationActionName: t.procedure
    .input(
      type({
        name: 'string',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': type(type(FieldSchema).array()).or('null'),
        'implementationName?': 'string | null',
        'implementation?': 'string | null',
        'configContract?': 'string | null',
        'infoLink?': 'string | null',
        'message?': ProviderMessageSchema,
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'presets?': type(type(NotificationResourceSchema).array()).or('null'),
        'link?': 'string | null',
        'onGrab?': 'boolean',
        'onDownload?': 'boolean',
        'onUpgrade?': 'boolean',
        'onRename?': 'boolean',
        'onMovieAdded?': 'boolean',
        'onMovieDelete?': 'boolean',
        'onMovieFileDelete?': 'boolean',
        'onMovieFileDeleteForUpgrade?': 'boolean',
        'onHealthIssue?': 'boolean',
        'includeHealthWarnings?': 'boolean',
        'onHealthRestored?': 'boolean',
        'onApplicationUpdate?': 'boolean',
        'onManualInteractionRequired?': 'boolean',
        'supportsOnGrab?': 'boolean',
        'supportsOnDownload?': 'boolean',
        'supportsOnUpgrade?': 'boolean',
        'supportsOnRename?': 'boolean',
        'supportsOnMovieAdded?': 'boolean',
        'supportsOnMovieDelete?': 'boolean',
        'supportsOnMovieFileDelete?': 'boolean',
        'supportsOnMovieFileDeleteForUpgrade?': 'boolean',
        'supportsOnHealthIssue?': 'boolean',
        'supportsOnHealthRestored?': 'boolean',
        'supportsOnApplicationUpdate?': 'boolean',
        'supportsOnManualInteractionRequired?': 'boolean',
        'testCommand?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Parse: t.procedure
    .input(type({ 'title?': 'string' }))
    .output(ParseResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3QualitydefinitionId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(QualityDefinitionResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3QualitydefinitionId: t.procedure
    .input(
      type({
        id: 'string',
        'quality?': QualitySchema,
        'title?': 'string | null',
        'weight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minSize?': 'number | null',
        'maxSize?': 'number | null',
        'preferredSize?': 'number | null',
      }),
    )
    .output(QualityDefinitionResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Qualitydefinition: t.procedure
    .output(type(QualityDefinitionResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3QualitydefinitionUpdate: t.procedure
    .input(type(QualityDefinitionResourceSchema).array())
    .output(type(QualityDefinitionResourceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3QualitydefinitionLimits: t.procedure
    .output(QualityDefinitionLimitsResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Qualityprofile: t.procedure
    .output(type(QualityProfileResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Qualityprofile: t.procedure
    .input(QualityProfileResourceSchema)
    .output(QualityProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3QualityprofileId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(QualityProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3QualityprofileId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': 'string | null',
        'upgradeAllowed?': 'boolean',
        'cutoff?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'items?': type(type(QualityProfileQualityItemResourceSchema).array()).or('null'),
        'minFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cutoffFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minUpgradeFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'formatItems?': type(type(ProfileFormatItemResourceSchema).array()).or('null'),
        'language?': LanguageSchema,
      }),
    )
    .output(QualityProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3QualityprofileId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3QualityprofileSchema: t.procedure.output(QualityProfileResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV3QueueId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'removeFromClient?': 'boolean',
        'blocklist?': 'boolean',
        'skipRedownload?': 'boolean',
        'changeCategory?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3QueueBulk: t.procedure
    .input(
      type({
        'removeFromClient?': 'boolean',
        'blocklist?': 'boolean',
        'skipRedownload?': 'boolean',
        'changeCategory?': 'boolean',
        'ids?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        ).or('null'),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Queue: t.procedure
    .input(
      type({
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sortKey?': 'string',
        'sortDirection?': SortDirectionSchema,
        'includeUnknownMovieItems?': 'boolean',
        'includeMovie?': 'boolean',
        'movieIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'protocol?': DownloadProtocolSchema,
        'languages?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'quality?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'status?': type(QueueStatusSchema).array(),
      }),
    )
    .output(QueueResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3QueueGrabId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3QueueGrabBulk: t.procedure
    .input(QueueBulkResourceSchema)
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3QueueDetails: t.procedure
    .input(
      type({
        'movieId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'includeMovie?': 'boolean',
      }),
    )
    .output(type(QueueResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3QueueStatus: t.procedure.output(QueueStatusResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Release: t.procedure
    .input(type({ 'movieId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(ReleaseResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Release: t.procedure
    .input(ReleaseResourceSchema)
    .output(ReleaseResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Releaseprofile: t.procedure
    .output(type(ReleaseProfileResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Releaseprofile: t.procedure
    .input(ReleaseProfileResourceSchema)
    .output(ReleaseProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ReleaseprofileId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ReleaseProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ReleaseprofileId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': 'string | null',
        'enabled?': 'boolean',
        'required?': 'unknown',
        'ignored?': 'unknown',
        'indexerId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
      }),
    )
    .output(ReleaseProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3ReleaseprofileId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3ReleasePush: t.procedure
    .input(ReleaseResourceSchema)
    .output(type(ReleaseResourceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Remotepathmapping: t.procedure
    .output(type(RemotePathMappingResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV3Remotepathmapping: t.procedure
    .input(RemotePathMappingResourceSchema)
    .output(RemotePathMappingResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3RemotepathmappingId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(RemotePathMappingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3RemotepathmappingId: t.procedure
    .input(
      type({
        id: 'string',
        'host?': 'string | null',
        'remotePath?': 'string | null',
        'localPath?': 'string | null',
      }),
    )
    .output(RemotePathMappingResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3RemotepathmappingId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Rename: t.procedure
    .input(
      type({
        'movieId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
      }),
    )
    .output(type(RenameMovieResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3Rootfolder: t.procedure.output(type(RootFolderResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Rootfolder: t.procedure
    .input(RootFolderResourceSchema)
    .output(RootFolderResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3RootfolderId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(RootFolderResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3RootfolderId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3SystemStatus: t.procedure.output(SystemResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3SystemRoutes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3SystemRoutesDuplicate: t.procedure.output(type({ '[string]': 'string[]' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3SystemShutdown: t.procedure.output(SystemShutdownResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3SystemRestart: t.procedure.output(SystemRestartResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Tag: t.procedure.output(type(TagResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV3Tag: t.procedure
    .input(TagResourceSchema)
    .output(TagResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3TagId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(TagResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3TagId: t.procedure
    .input(type({ id: 'string', 'label?': 'string | null' }))
    .output(TagResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV3TagId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3TagDetail: t.procedure.output(type(TagDetailsResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3TagDetailId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(TagDetailsResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3SystemTask: t.procedure.output(type(TaskResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3SystemTaskId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(TaskResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigUiId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(UiConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV3ConfigUiId: t.procedure
    .input(
      type({
        id: 'string',
        'firstDayOfWeek?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'calendarWeekColumnHeader?': 'string | null',
        'movieRuntimeFormat?': MovieRuntimeFormatTypeSchema,
        'shortDateFormat?': 'string | null',
        'longDateFormat?': 'string | null',
        'timeFormat?': 'string | null',
        'showRelativeDates?': 'boolean',
        'enableColorImpairedMode?': 'boolean',
        'movieInfoLanguage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'uiLanguage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'theme?': 'string | null',
      }),
    )
    .output(UiConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV3ConfigUi: t.procedure.output(UiConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3Update: t.procedure.output(type(UpdateResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3LogFileUpdate: t.procedure.output(type(LogFileResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV3LogFileUpdateFilename: t.procedure
    .input(type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
