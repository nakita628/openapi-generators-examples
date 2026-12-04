import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddAuthorOptionsSchema,
  AddBookOptionsSchema,
  AllowFingerprintingSchema,
  ApiInfoResourceSchema,
  AuthenticationRequiredTypeSchema,
  AuthenticationTypeSchema,
  AuthorEditorResourceSchema,
  AuthorResourceSchema,
  AuthorStatisticsResourceSchema,
  AuthorStatusTypeSchema,
  BackupResourceSchema,
  BlocklistBulkResourceSchema,
  BlocklistResourcePagingResourceSchema,
  BookEditorResourceSchema,
  BookFileListResourceSchema,
  BookFileResourceSchema,
  BookResourcePagingResourceSchema,
  BookResourceSchema,
  BookSchema,
  BookStatisticsResourceSchema,
  BooksMonitoredResourceSchema,
  BookshelfResourceSchema,
  CertificateValidationTypeSchema,
  CommandResourceSchema,
  CustomFilterResourceSchema,
  CustomFormatResourceSchema,
  CustomFormatSpecificationSchemaSchema,
  DelayProfileResourceSchema,
  DevelopmentConfigResourceSchema,
  DiskSpaceResourceSchema,
  DownloadClientBulkResourceSchema,
  DownloadClientConfigResourceSchema,
  DownloadClientResourceSchema,
  DownloadProtocolSchema,
  EditionResourceSchema,
  EntityHistoryEventTypeSchema,
  FieldSchema,
  FileDateTypeSchema,
  HealthResourceSchema,
  HistoryResourcePagingResourceSchema,
  HistoryResourceSchema,
  HostConfigResourceSchema,
  ImportListBulkResourceSchema,
  ImportListExclusionResourceSchema,
  ImportListMonitorTypeSchema,
  ImportListResourceSchema,
  ImportListTypeSchema,
  IndexerBulkResourceSchema,
  IndexerConfigResourceSchema,
  IndexerFlagResourceSchema,
  IndexerResourceSchema,
  LanguageResourceSchema,
  LinksSchema,
  LogFileResourceSchema,
  LogResourcePagingResourceSchema,
  ManualImportResourceSchema,
  ManualImportUpdateResourceSchema,
  MediaCoverSchema,
  MediaInfoResourceSchema,
  MediaManagementConfigResourceSchema,
  MetadataProfileResourceSchema,
  MetadataProviderConfigResourceSchema,
  MetadataResourceSchema,
  MonitorTypesSchema,
  NamingConfigResourceSchema,
  NewItemMonitorTypesSchema,
  NotificationResourceSchema,
  ParseResourceSchema,
  ParsedTrackInfoSchema,
  ProfileFormatItemResourceSchema,
  ProperDownloadTypesSchema,
  ProviderMessageSchema,
  ProxyTypeSchema,
  QualityDefinitionResourceSchema,
  QualityModelSchema,
  QualityProfileQualityItemResourceSchema,
  QualityProfileResourceSchema,
  QualitySchema,
  QueueBulkResourceSchema,
  QueueResourcePagingResourceSchema,
  QueueResourceSchema,
  QueueStatusResourceSchema,
  RatingsSchema,
  ReleaseProfileResourceSchema,
  ReleaseResourceSchema,
  RemotePathMappingResourceSchema,
  RenameBookResourceSchema,
  RescanAfterRefreshTypeSchema,
  RetagBookResourceSchema,
  RootFolderResourceSchema,
  SeriesResourceSchema,
  SortDirectionSchema,
  SystemResourceSchema,
  TagDetailsResourceSchema,
  TagResourceSchema,
  TaskResourceSchema,
  UiConfigResourceSchema,
  UpdateMechanismSchema,
  UpdateResourceSchema,
  WriteAudioTagsTypeSchema,
  WriteBookTagsTypeSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApi: t.procedure.output(ApiInfoResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Author: t.procedure.output(type(AuthorResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Author: t.procedure
    .input(AuthorResourceSchema)
    .output(AuthorResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AuthorId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(AuthorResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AuthorId: t.procedure
    .input(
      type({
        'moveFiles?': 'boolean',
        id: 'string',
        'authorMetadataId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'status?': AuthorStatusTypeSchema,
        'ended?': 'boolean',
        'authorName?': 'string | null',
        'authorNameLastFirst?': 'string | null',
        'foreignAuthorId?': 'string | null',
        'titleSlug?': 'string | null',
        'overview?': 'string | null',
        'disambiguation?': 'string | null',
        'links?': type(type(LinksSchema).array()).or('null'),
        'nextBook?': BookSchema,
        'lastBook?': BookSchema,
        'images?': type(type(MediaCoverSchema).array()).or('null'),
        'remotePoster?': 'string | null',
        'path?': 'string | null',
        'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'monitored?': 'boolean',
        'monitorNewItems?': NewItemMonitorTypesSchema,
        'rootFolderPath?': 'string | null',
        'folder?': 'string | null',
        'genres?': 'string[] | null',
        'cleanName?': 'string | null',
        'sortName?': 'string | null',
        'sortNameLastFirst?': 'string | null',
        'tags?': type(
          type('number.integer >= -2147483648 & number.integer <= 2147483647')
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ).or('null'),
        'added?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'addOptions?': AddAuthorOptionsSchema,
        'ratings?': RatingsSchema,
        'statistics?': AuthorStatisticsResourceSchema,
      }),
    )
    .output(AuthorResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AuthorId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'deleteFiles?': 'boolean',
        'addImportListExclusion?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AuthorEditor: t.procedure.input(AuthorEditorResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1AuthorEditor: t.procedure.input(AuthorEditorResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1AuthorLookup: t.procedure.input(type({ 'term?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SystemBackup: t.procedure.output(type(BackupResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1SystemBackupId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SystemBackupRestoreId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SystemBackupRestoreUpload: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Blocklist: t.procedure
    .input(
      type({
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sortKey?': 'string',
        'sortDirection?': SortDirectionSchema,
      }),
    )
    .output(BlocklistResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BlocklistId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BlocklistBulk: t.procedure.input(BlocklistBulkResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Book: t.procedure
    .input(
      type({
        'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'bookIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'titleSlug?': 'string',
        'includeAllAuthorBooks?': 'boolean',
      }),
    )
    .output(type(BookResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Book: t.procedure
    .input(BookResourceSchema)
    .output(BookResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BookIdOverview: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BookId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(BookResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BookId: t.procedure
    .input(
      type({
        id: 'string',
        'title?': 'string | null',
        'authorTitle?': 'string | null',
        'seriesTitle?': 'string | null',
        'disambiguation?': 'string | null',
        'overview?': 'string | null',
        'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'foreignBookId?': 'string | null',
        'foreignEditionId?': 'string | null',
        'titleSlug?': 'string | null',
        'monitored?': 'boolean',
        'anyEditionOk?': 'boolean',
        'ratings?': RatingsSchema,
        'releaseDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'pageCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'genres?': 'string[] | null',
        'author?': AuthorResourceSchema,
        'images?': type(type(MediaCoverSchema).array()).or('null'),
        'links?': type(type(LinksSchema).array()).or('null'),
        'statistics?': BookStatisticsResourceSchema,
        'added?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'addOptions?': AddBookOptionsSchema,
        'remoteCover?': 'string | null',
        'lastSearchTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'editions?': type(type(EditionResourceSchema).array()).or('null'),
      }),
    )
    .output(BookResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BookId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'deleteFiles?': 'boolean',
        'addImportListExclusion?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BookMonitor: t.procedure.input(BooksMonitoredResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1BookEditor: t.procedure.input(BookEditorResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1BookEditor: t.procedure.input(BookEditorResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Bookfile: t.procedure
    .input(
      type({
        'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'bookFileIds?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).array(),
        'bookId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'unmapped?': 'boolean',
      }),
    )
    .output(type(BookFileResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BookfileId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(BookFileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BookfileId: t.procedure
    .input(
      type({
        id: 'string',
        'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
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
        'quality?': QualityModelSchema,
        'qualityWeight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'indexerFlags?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        'mediaInfo?': MediaInfoResourceSchema,
        'qualityCutoffNotMet?': 'boolean',
        'audioTags?': ParsedTrackInfoSchema,
      }),
    )
    .output(BookFileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1BookfileId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1BookfileEditor: t.procedure.input(BookFileListResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1BookfileBulk: t.procedure.input(BookFileListResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1BookLookup: t.procedure.input(type({ 'term?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Bookshelf: t.procedure.input(BookshelfResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Calendar: t.procedure
    .input(
      type({
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'unmonitored?': 'boolean',
        'includeAuthor?': 'boolean',
      }),
    )
    .output(type(BookResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CalendarId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(BookResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Command: t.procedure.output(type(CommandResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Command: t.procedure
    .input(CommandResourceSchema)
    .output(CommandResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CommandId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(CommandResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1CommandId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Customfilter: t.procedure.output(type(CustomFilterResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Customfilter: t.procedure
    .input(CustomFilterResourceSchema)
    .output(CustomFilterResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomfilterId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(CustomFilterResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomfilterId: t.procedure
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
  deleteApiV1CustomfilterId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Customformat: t.procedure.output(type(CustomFormatResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Customformat: t.procedure
    .input(CustomFormatResourceSchema)
    .output(CustomFormatResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomformatId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(CustomFormatResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1CustomformatId: t.procedure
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
  deleteApiV1CustomformatId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CustomformatSchema: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1WantedCutoff: t.procedure
    .input(
      type({
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sortKey?': 'string',
        'sortDirection?': SortDirectionSchema,
        'includeAuthor?': 'boolean',
        'monitored?': 'boolean',
      }),
    )
    .output(BookResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WantedCutoffId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(BookResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Delayprofile: t.procedure.output(type(DelayProfileResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Delayprofile: t.procedure
    .input(DelayProfileResourceSchema)
    .output(DelayProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DelayprofileId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(DelayProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DelayprofileId: t.procedure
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
  deleteApiV1DelayprofileId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DelayprofileReorderId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'afterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigDevelopment: t.procedure.output(DevelopmentConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigDevelopmentId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(DevelopmentConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigDevelopmentId: t.procedure
    .input(
      type({
        id: 'string',
        'metadataSource?': 'string | null',
        'consoleLogLevel?': 'string | null',
        'logSql?': 'boolean',
        'logRotate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filterSentryEvents?': 'boolean',
      }),
    )
    .output(DevelopmentConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Diskspace: t.procedure.output(type(DiskSpaceResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Downloadclient: t.procedure
    .output(type(DownloadClientResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Downloadclient: t.procedure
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
  getApiV1DownloadclientId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(DownloadClientResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DownloadclientId: t.procedure
    .input(
      type({
        'forceSave?': 'boolean',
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
  deleteApiV1DownloadclientId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1DownloadclientBulk: t.procedure
    .input(DownloadClientBulkResourceSchema)
    .output(DownloadClientResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1DownloadclientBulk: t.procedure
    .input(DownloadClientBulkResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1DownloadclientSchema: t.procedure
    .output(type(DownloadClientResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1DownloadclientTest: t.procedure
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
  postApiV1DownloadclientTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1DownloadclientActionName: t.procedure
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
  getApiV1ConfigDownloadclient: t.procedure.output(DownloadClientConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigDownloadclientId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(DownloadClientConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigDownloadclientId: t.procedure
    .input(
      type({
        id: 'string',
        'downloadClientWorkingFolders?': 'string | null',
        'enableCompletedDownloadHandling?': 'boolean',
        'autoRedownloadFailed?': 'boolean',
        'autoRedownloadFailedFromInteractiveSearch?': 'boolean',
      }),
    )
    .output(DownloadClientConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Edition: t.procedure
    .input(
      type({
        'bookId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
      }),
    )
    .output(type(EditionResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Filesystem: t.procedure
    .input(
      type({
        'path?': 'string',
        'includeFiles?': 'boolean',
        'allowFoldersWithoutTrailingSlashes?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FilesystemType: t.procedure.input(type({ 'path?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1FilesystemMediafiles: t.procedure.input(type({ 'path?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Health: t.procedure.output(type(HealthResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1History: t.procedure
    .input(
      type({
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sortKey?': 'string',
        'sortDirection?': SortDirectionSchema,
        'includeAuthor?': 'boolean',
        'includeBook?': 'boolean',
        'eventType?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'downloadId?': 'string',
      }),
    )
    .output(HistoryResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistorySince: t.procedure
    .input(
      type({
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'eventType?': EntityHistoryEventTypeSchema,
        'includeAuthor?': 'boolean',
        'includeBook?': 'boolean',
      }),
    )
    .output(type(HistoryResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistoryAuthor: t.procedure
    .input(
      type({
        'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'eventType?': EntityHistoryEventTypeSchema,
        'includeAuthor?': 'boolean',
        'includeBook?': 'boolean',
      }),
    )
    .output(type(HistoryResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1HistoryFailedId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigHost: t.procedure.output(HostConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigHostId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(HostConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigHostId: t.procedure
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
        'analyticsEnabled?': 'boolean',
        'username?': 'string | null',
        'password?': 'string | null',
        'passwordConfirmation?': 'string | null',
        'logLevel?': 'string | null',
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
      }),
    )
    .output(HostConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Importlist: t.procedure.output(type(ImportListResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Importlist: t.procedure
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
        'enableAutomaticAdd?': 'boolean',
        'shouldMonitor?': ImportListMonitorTypeSchema,
        'shouldMonitorExisting?': 'boolean',
        'shouldSearch?': 'boolean',
        'rootFolderPath?': 'string | null',
        'monitorNewItems?': NewItemMonitorTypesSchema,
        'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'listType?': ImportListTypeSchema,
        'listOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minRefreshInterval?': 'string',
      }),
    )
    .output(ImportListResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ImportlistId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ImportListResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ImportlistId: t.procedure
    .input(
      type({
        'forceSave?': 'boolean',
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
        'presets?': type(type(ImportListResourceSchema).array()).or('null'),
        'enableAutomaticAdd?': 'boolean',
        'shouldMonitor?': ImportListMonitorTypeSchema,
        'shouldMonitorExisting?': 'boolean',
        'shouldSearch?': 'boolean',
        'rootFolderPath?': 'string | null',
        'monitorNewItems?': NewItemMonitorTypesSchema,
        'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'listType?': ImportListTypeSchema,
        'listOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minRefreshInterval?': 'string',
      }),
    )
    .output(ImportListResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ImportlistId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ImportlistBulk: t.procedure
    .input(ImportListBulkResourceSchema)
    .output(ImportListResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ImportlistBulk: t.procedure.input(ImportListBulkResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ImportlistSchema: t.procedure.output(type(ImportListResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ImportlistTest: t.procedure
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
        'enableAutomaticAdd?': 'boolean',
        'shouldMonitor?': ImportListMonitorTypeSchema,
        'shouldMonitorExisting?': 'boolean',
        'shouldSearch?': 'boolean',
        'rootFolderPath?': 'string | null',
        'monitorNewItems?': NewItemMonitorTypesSchema,
        'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'listType?': ImportListTypeSchema,
        'listOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minRefreshInterval?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ImportlistTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ImportlistActionName: t.procedure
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
        'enableAutomaticAdd?': 'boolean',
        'shouldMonitor?': ImportListMonitorTypeSchema,
        'shouldMonitorExisting?': 'boolean',
        'shouldSearch?': 'boolean',
        'rootFolderPath?': 'string | null',
        'monitorNewItems?': NewItemMonitorTypesSchema,
        'qualityProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'metadataProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'listType?': ImportListTypeSchema,
        'listOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minRefreshInterval?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Importlistexclusion: t.procedure
    .output(type(ImportListExclusionResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Importlistexclusion: t.procedure
    .input(ImportListExclusionResourceSchema)
    .output(ImportListExclusionResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ImportlistexclusionId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ImportListExclusionResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ImportlistexclusionId: t.procedure
    .input(type({ id: 'string', 'foreignId?': 'string | null', 'authorName?': 'string | null' }))
    .output(ImportListExclusionResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ImportlistexclusionId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Indexer: t.procedure.output(type(IndexerResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Indexer: t.procedure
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
  getApiV1IndexerId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(IndexerResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1IndexerId: t.procedure
    .input(
      type({
        'forceSave?': 'boolean',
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
  deleteApiV1IndexerId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1IndexerBulk: t.procedure
    .input(IndexerBulkResourceSchema)
    .output(IndexerResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1IndexerBulk: t.procedure.input(IndexerBulkResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1IndexerSchema: t.procedure.output(type(IndexerResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1IndexerTest: t.procedure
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
  postApiV1IndexerTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1IndexerActionName: t.procedure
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
  getApiV1ConfigIndexer: t.procedure.output(IndexerConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigIndexerId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(IndexerConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigIndexerId: t.procedure
    .input(
      type({
        id: 'string',
        'minimumAge?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maximumSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'retention?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'rssSyncInterval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(IndexerConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Indexerflag: t.procedure.output(type(IndexerFlagResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Language: t.procedure.output(type(LanguageResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LanguageId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(LanguageResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Localization: t.procedure.output(type('string')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Log: t.procedure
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
  getApiV1LogFile: t.procedure.output(type(LogFileResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LogFileFilename: t.procedure
    .input(type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Manualimport: t.procedure
    .input(
      type({
        'folder?': 'string',
        'downloadId?': 'string',
        'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filterExistingFiles?': 'boolean',
        'replaceExistingFiles?': 'boolean',
      }),
    )
    .output(type(ManualImportResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Manualimport: t.procedure
    .input(type(ManualImportUpdateResourceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediacoverAuthorAuthorIdFilename: t.procedure
    .input(
      type({
        authorId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        filename: type('string').and(/(.+)\.(jpg|png|gif)/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediacoverBookBookIdFilename: t.procedure
    .input(
      type({
        bookId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        filename: type('string').and(/(.+)\.(jpg|png|gif)/),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigMediamanagement: t.procedure
    .output(MediaManagementConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigMediamanagementId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(MediaManagementConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigMediamanagementId: t.procedure
    .input(
      type({
        id: 'string',
        'autoUnmonitorPreviouslyDownloadedBooks?': 'boolean',
        'recycleBin?': 'string | null',
        'recycleBinCleanupDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'downloadPropersAndRepacks?': ProperDownloadTypesSchema,
        'createEmptyAuthorFolders?': 'boolean',
        'deleteEmptyFolders?': 'boolean',
        'fileDate?': FileDateTypeSchema,
        'watchLibraryForChanges?': 'boolean',
        'rescanAfterRefresh?': RescanAfterRefreshTypeSchema,
        'allowFingerprinting?': AllowFingerprintingSchema,
        'setPermissionsLinux?': 'boolean',
        'chmodFolder?': 'string | null',
        'chownGroup?': 'string | null',
        'skipFreeSpaceCheckWhenImporting?': 'boolean',
        'minimumFreeSpaceWhenImporting?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'copyUsingHardlinks?': 'boolean',
        'importExtraFiles?': 'boolean',
        'extraFileExtensions?': 'string | null',
      }),
    )
    .output(MediaManagementConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Metadata: t.procedure.output(type(MetadataResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Metadata: t.procedure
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
  getApiV1MetadataId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(MetadataResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MetadataId: t.procedure
    .input(
      type({
        'forceSave?': 'boolean',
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
        'presets?': type(type(MetadataResourceSchema).array()).or('null'),
        'enable?': 'boolean',
      }),
    )
    .output(MetadataResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MetadataId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetadataSchema: t.procedure.output(type(MetadataResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1MetadataTest: t.procedure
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
  postApiV1MetadataTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1MetadataActionName: t.procedure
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
  getApiV1Metadataprofile: t.procedure
    .output(type(MetadataProfileResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Metadataprofile: t.procedure
    .input(MetadataProfileResourceSchema)
    .output(MetadataProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetadataprofileId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(MetadataProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1MetadataprofileId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': 'string | null',
        'minPopularity?': 'number',
        'skipMissingDate?': 'boolean',
        'skipMissingIsbn?': 'boolean',
        'skipPartsAndSets?': 'boolean',
        'skipSeriesSecondary?': 'boolean',
        'allowedLanguages?': 'string | null',
        'minPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ignored?': 'string[] | null',
      }),
    )
    .output(MetadataProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1MetadataprofileId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MetadataprofileSchema: t.procedure.output(MetadataProfileResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigMetadataprovider: t.procedure
    .output(MetadataProviderConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigMetadataproviderId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(MetadataProviderConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigMetadataproviderId: t.procedure
    .input(
      type({
        id: 'string',
        'writeAudioTags?': WriteAudioTagsTypeSchema,
        'scrubAudioTags?': 'boolean',
        'writeBookTags?': WriteBookTagsTypeSchema,
        'updateCovers?': 'boolean',
        'embedMetadata?': 'boolean',
      }),
    )
    .output(MetadataProviderConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WantedMissing: t.procedure
    .input(
      type({
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sortKey?': 'string',
        'sortDirection?': SortDirectionSchema,
        'includeAuthor?': 'boolean',
        'monitored?': 'boolean',
      }),
    )
    .output(BookResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WantedMissingId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(BookResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigNaming: t.procedure.output(NamingConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ConfigNamingId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(NamingConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigNamingId: t.procedure
    .input(
      type({
        id: 'string',
        'renameBooks?': 'boolean',
        'replaceIllegalCharacters?': 'boolean',
        'colonReplacementFormat?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'standardBookFormat?': 'string | null',
        'authorFolderFormat?': 'string | null',
        'includeAuthorName?': 'boolean',
        'includeBookTitle?': 'boolean',
        'includeQuality?': 'boolean',
        'replaceSpaces?': 'boolean',
        'separator?': 'string | null',
        'numberStyle?': 'string | null',
      }),
    )
    .output(NamingConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigNamingExamples: t.procedure
    .input(
      type({
        'renameBooks?': 'boolean',
        'replaceIllegalCharacters?': 'boolean',
        'colonReplacementFormat?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'standardBookFormat?': 'string',
        'authorFolderFormat?': 'string',
        'includeAuthorName?': 'boolean',
        'includeBookTitle?': 'boolean',
        'includeQuality?': 'boolean',
        'replaceSpaces?': 'boolean',
        'separator?': 'string',
        'numberStyle?': 'string',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'resourceName?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Notification: t.procedure.output(type(NotificationResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Notification: t.procedure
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
        'onReleaseImport?': 'boolean',
        'onUpgrade?': 'boolean',
        'onRename?': 'boolean',
        'onAuthorAdded?': 'boolean',
        'onAuthorDelete?': 'boolean',
        'onBookDelete?': 'boolean',
        'onBookFileDelete?': 'boolean',
        'onBookFileDeleteForUpgrade?': 'boolean',
        'onHealthIssue?': 'boolean',
        'onDownloadFailure?': 'boolean',
        'onImportFailure?': 'boolean',
        'onBookRetag?': 'boolean',
        'onApplicationUpdate?': 'boolean',
        'supportsOnGrab?': 'boolean',
        'supportsOnReleaseImport?': 'boolean',
        'supportsOnUpgrade?': 'boolean',
        'supportsOnRename?': 'boolean',
        'supportsOnAuthorAdded?': 'boolean',
        'supportsOnAuthorDelete?': 'boolean',
        'supportsOnBookDelete?': 'boolean',
        'supportsOnBookFileDelete?': 'boolean',
        'supportsOnBookFileDeleteForUpgrade?': 'boolean',
        'supportsOnHealthIssue?': 'boolean',
        'includeHealthWarnings?': 'boolean',
        'supportsOnDownloadFailure?': 'boolean',
        'supportsOnImportFailure?': 'boolean',
        'supportsOnBookRetag?': 'boolean',
        'supportsOnApplicationUpdate?': 'boolean',
        'testCommand?': 'string | null',
      }),
    )
    .output(NotificationResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(NotificationResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1NotificationId: t.procedure
    .input(
      type({
        'forceSave?': 'boolean',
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
        'presets?': type(type(NotificationResourceSchema).array()).or('null'),
        'link?': 'string | null',
        'onGrab?': 'boolean',
        'onReleaseImport?': 'boolean',
        'onUpgrade?': 'boolean',
        'onRename?': 'boolean',
        'onAuthorAdded?': 'boolean',
        'onAuthorDelete?': 'boolean',
        'onBookDelete?': 'boolean',
        'onBookFileDelete?': 'boolean',
        'onBookFileDeleteForUpgrade?': 'boolean',
        'onHealthIssue?': 'boolean',
        'onDownloadFailure?': 'boolean',
        'onImportFailure?': 'boolean',
        'onBookRetag?': 'boolean',
        'onApplicationUpdate?': 'boolean',
        'supportsOnGrab?': 'boolean',
        'supportsOnReleaseImport?': 'boolean',
        'supportsOnUpgrade?': 'boolean',
        'supportsOnRename?': 'boolean',
        'supportsOnAuthorAdded?': 'boolean',
        'supportsOnAuthorDelete?': 'boolean',
        'supportsOnBookDelete?': 'boolean',
        'supportsOnBookFileDelete?': 'boolean',
        'supportsOnBookFileDeleteForUpgrade?': 'boolean',
        'supportsOnHealthIssue?': 'boolean',
        'includeHealthWarnings?': 'boolean',
        'supportsOnDownloadFailure?': 'boolean',
        'supportsOnImportFailure?': 'boolean',
        'supportsOnBookRetag?': 'boolean',
        'supportsOnApplicationUpdate?': 'boolean',
        'testCommand?': 'string | null',
      }),
    )
    .output(NotificationResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1NotificationId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NotificationSchema: t.procedure
    .output(type(NotificationResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationTest: t.procedure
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
        'onReleaseImport?': 'boolean',
        'onUpgrade?': 'boolean',
        'onRename?': 'boolean',
        'onAuthorAdded?': 'boolean',
        'onAuthorDelete?': 'boolean',
        'onBookDelete?': 'boolean',
        'onBookFileDelete?': 'boolean',
        'onBookFileDeleteForUpgrade?': 'boolean',
        'onHealthIssue?': 'boolean',
        'onDownloadFailure?': 'boolean',
        'onImportFailure?': 'boolean',
        'onBookRetag?': 'boolean',
        'onApplicationUpdate?': 'boolean',
        'supportsOnGrab?': 'boolean',
        'supportsOnReleaseImport?': 'boolean',
        'supportsOnUpgrade?': 'boolean',
        'supportsOnRename?': 'boolean',
        'supportsOnAuthorAdded?': 'boolean',
        'supportsOnAuthorDelete?': 'boolean',
        'supportsOnBookDelete?': 'boolean',
        'supportsOnBookFileDelete?': 'boolean',
        'supportsOnBookFileDeleteForUpgrade?': 'boolean',
        'supportsOnHealthIssue?': 'boolean',
        'includeHealthWarnings?': 'boolean',
        'supportsOnDownloadFailure?': 'boolean',
        'supportsOnImportFailure?': 'boolean',
        'supportsOnBookRetag?': 'boolean',
        'supportsOnApplicationUpdate?': 'boolean',
        'testCommand?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1NotificationTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1NotificationActionName: t.procedure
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
        'onReleaseImport?': 'boolean',
        'onUpgrade?': 'boolean',
        'onRename?': 'boolean',
        'onAuthorAdded?': 'boolean',
        'onAuthorDelete?': 'boolean',
        'onBookDelete?': 'boolean',
        'onBookFileDelete?': 'boolean',
        'onBookFileDeleteForUpgrade?': 'boolean',
        'onHealthIssue?': 'boolean',
        'onDownloadFailure?': 'boolean',
        'onImportFailure?': 'boolean',
        'onBookRetag?': 'boolean',
        'onApplicationUpdate?': 'boolean',
        'supportsOnGrab?': 'boolean',
        'supportsOnReleaseImport?': 'boolean',
        'supportsOnUpgrade?': 'boolean',
        'supportsOnRename?': 'boolean',
        'supportsOnAuthorAdded?': 'boolean',
        'supportsOnAuthorDelete?': 'boolean',
        'supportsOnBookDelete?': 'boolean',
        'supportsOnBookFileDelete?': 'boolean',
        'supportsOnBookFileDeleteForUpgrade?': 'boolean',
        'supportsOnHealthIssue?': 'boolean',
        'includeHealthWarnings?': 'boolean',
        'supportsOnDownloadFailure?': 'boolean',
        'supportsOnImportFailure?': 'boolean',
        'supportsOnBookRetag?': 'boolean',
        'supportsOnApplicationUpdate?': 'boolean',
        'testCommand?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Parse: t.procedure
    .input(type({ 'title?': 'string' }))
    .output(ParseResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QualitydefinitionId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(QualityDefinitionResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1QualitydefinitionId: t.procedure
    .input(
      type({
        id: 'string',
        'quality?': QualitySchema,
        'title?': 'string | null',
        'weight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minSize?': 'number | null',
        'maxSize?': 'number | null',
      }),
    )
    .output(QualityDefinitionResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Qualitydefinition: t.procedure
    .output(type(QualityDefinitionResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1QualitydefinitionUpdate: t.procedure
    .input(type(QualityDefinitionResourceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Qualityprofile: t.procedure
    .output(type(QualityProfileResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Qualityprofile: t.procedure
    .input(QualityProfileResourceSchema)
    .output(QualityProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QualityprofileId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(QualityProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1QualityprofileId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': 'string | null',
        'upgradeAllowed?': 'boolean',
        'cutoff?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'items?': type(type(QualityProfileQualityItemResourceSchema).array()).or('null'),
        'minFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cutoffFormatScore?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'formatItems?': type(type(ProfileFormatItemResourceSchema).array()).or('null'),
      }),
    )
    .output(QualityProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1QualityprofileId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QualityprofileSchema: t.procedure.output(QualityProfileResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV1QueueId: t.procedure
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
  deleteApiV1QueueBulk: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Queue: t.procedure
    .input(
      type({
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sortKey?': 'string',
        'sortDirection?': SortDirectionSchema,
        'includeUnknownAuthorItems?': 'boolean',
        'includeAuthor?': 'boolean',
        'includeBook?': 'boolean',
      }),
    )
    .output(QueueResourcePagingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1QueueGrabId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1QueueGrabBulk: t.procedure.input(QueueBulkResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1QueueDetails: t.procedure
    .input(
      type({
        'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'bookIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'includeAuthor?': 'boolean',
        'includeBook?': 'boolean',
      }),
    )
    .output(type(QueueResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1QueueStatus: t.procedure.output(QueueStatusResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Release: t.procedure
    .input(
      type({
        'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(ReleaseResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Release: t.procedure
    .input(ReleaseResourceSchema)
    .output(ReleaseResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Releaseprofile: t.procedure
    .output(type(ReleaseProfileResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Releaseprofile: t.procedure
    .input(ReleaseProfileResourceSchema)
    .output(ReleaseProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ReleaseprofileId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ReleaseProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ReleaseprofileId: t.procedure
    .input(
      type({
        id: 'string',
        'enabled?': 'boolean',
        'required?': 'string[] | null',
        'ignored?': 'string[] | null',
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
  deleteApiV1ReleaseprofileId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ReleasePush: t.procedure
    .input(ReleaseResourceSchema)
    .output(ReleaseResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Remotepathmapping: t.procedure
    .output(type(RemotePathMappingResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Remotepathmapping: t.procedure
    .input(RemotePathMappingResourceSchema)
    .output(RemotePathMappingResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RemotepathmappingId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(RemotePathMappingResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RemotepathmappingId: t.procedure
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
  deleteApiV1RemotepathmappingId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Rename: t.procedure
    .input(
      type({
        'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(RenameBookResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Retag: t.procedure
    .input(
      type({
        'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'bookId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(RetagBookResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Rootfolder: t.procedure.output(type(RootFolderResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Rootfolder: t.procedure
    .input(RootFolderResourceSchema)
    .output(RootFolderResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RootfolderId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(RootFolderResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1RootfolderId: t.procedure
    .input(
      type({
        id: 'string',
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
        'isCalibreLibrary?': 'boolean',
        'host?': 'string | null',
        'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'urlBase?': 'string | null',
        'username?': 'string | null',
        'password?': 'string | null',
        'library?': 'string | null',
        'outputFormat?': 'string | null',
        'outputProfile?': 'string | null',
        'useSsl?': 'boolean',
        'accessible?': 'boolean',
        'freeSpace?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'totalSpace?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
      }),
    )
    .output(RootFolderResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1RootfolderId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Search: t.procedure.input(type({ 'term?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Series: t.procedure
    .input(type({ 'authorId?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(type(SeriesResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemStatus: t.procedure.output(SystemResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SystemRoutes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SystemRoutesDuplicate: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SystemShutdown: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1SystemRestart: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Tag: t.procedure.output(type(TagResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Tag: t.procedure
    .input(TagResourceSchema)
    .output(TagResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(TagResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1TagId: t.procedure
    .input(type({ id: 'string', 'label?': 'string | null' }))
    .output(TagResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1TagId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagDetail: t.procedure.output(type(TagDetailsResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1TagDetailId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(TagDetailsResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1SystemTask: t.procedure.output(type(TaskResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1SystemTaskId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(TaskResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigUiId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(UiConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigUiId: t.procedure
    .input(
      type({
        id: 'string',
        'firstDayOfWeek?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'calendarWeekColumnHeader?': 'string | null',
        'shortDateFormat?': 'string | null',
        'longDateFormat?': 'string | null',
        'timeFormat?': 'string | null',
        'showRelativeDates?': 'boolean',
        'enableColorImpairedMode?': 'boolean',
        'uiLanguage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'theme?': 'string | null',
      }),
    )
    .output(UiConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigUi: t.procedure.output(UiConfigResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Update: t.procedure.output(type(UpdateResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LogFileUpdate: t.procedure.output(type(LogFileResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LogFileUpdateFilename: t.procedure
    .input(type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
