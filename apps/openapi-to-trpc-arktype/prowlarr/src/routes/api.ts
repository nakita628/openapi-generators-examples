import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiInfoResourceSchema,
  AppProfileResourceSchema,
  ApplicationBulkResourceSchema,
  ApplicationResourceSchema,
  ApplicationSyncLevelSchema,
  AuthenticationRequiredTypeSchema,
  AuthenticationTypeSchema,
  BackupResourceSchema,
  CertificateValidationTypeSchema,
  CommandResourceSchema,
  CustomFilterResourceSchema,
  DevelopmentConfigResourceSchema,
  DownloadClientBulkResourceSchema,
  DownloadClientCategorySchema,
  DownloadClientConfigResourceSchema,
  DownloadClientResourceSchema,
  DownloadProtocolSchema,
  FieldSchema,
  HealthResourceSchema,
  HistoryEventTypeSchema,
  HistoryResourcePagingResourceSchema,
  HistoryResourceSchema,
  HostConfigResourceSchema,
  IndexerBulkResourceSchema,
  IndexerCapabilityResourceSchema,
  IndexerCategorySchema,
  IndexerPrivacySchema,
  IndexerProxyResourceSchema,
  IndexerResourceSchema,
  IndexerStatsResourceSchema,
  IndexerStatusResourceSchema,
  LocalizationOptionSchema,
  LogFileResourceSchema,
  LogResourcePagingResourceSchema,
  NotificationResourceSchema,
  ProviderMessageSchema,
  ProxyTypeSchema,
  ReleaseResourceSchema,
  SortDirectionSchema,
  SystemResourceSchema,
  TagDetailsResourceSchema,
  TagResourceSchema,
  TaskResourceSchema,
  UiConfigResourceSchema,
  UpdateMechanismSchema,
  UpdateResourceSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApi: t.procedure.output(ApiInfoResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ApplicationsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(ApplicationResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApplicationsId: t.procedure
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
        'presets?': type(type(ApplicationResourceSchema).array()).or('null'),
        'syncLevel?': ApplicationSyncLevelSchema,
        'testCommand?': 'string | null',
      }),
    )
    .output(ApplicationResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApplicationsId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Applications: t.procedure.output(type(ApplicationResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Applications: t.procedure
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
        'presets?': type(type(ApplicationResourceSchema).array()).or('null'),
        'syncLevel?': ApplicationSyncLevelSchema,
        'testCommand?': 'string | null',
      }),
    )
    .output(ApplicationResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ApplicationsBulk: t.procedure
    .input(ApplicationBulkResourceSchema)
    .output(ApplicationResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1ApplicationsBulk: t.procedure.input(ApplicationBulkResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ApplicationsSchema: t.procedure
    .output(type(ApplicationResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApplicationsTest: t.procedure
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
        'presets?': type(type(ApplicationResourceSchema).array()).or('null'),
        'syncLevel?': ApplicationSyncLevelSchema,
        'testCommand?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1ApplicationsTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1ApplicationsActionName: t.procedure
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
        'presets?': type(type(ApplicationResourceSchema).array()).or('null'),
        'syncLevel?': ApplicationSyncLevelSchema,
        'testCommand?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Appprofile: t.procedure.output(type(AppProfileResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Appprofile: t.procedure
    .input(AppProfileResourceSchema)
    .output(AppProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppprofileId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(AppProfileResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AppprofileId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': 'string | null',
        'enableRss?': 'boolean',
        'enableAutomaticSearch?': 'boolean',
        'enableInteractiveSearch?': 'boolean',
        'minimumSeeders?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(AppProfileResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AppprofileId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AppprofileSchema: t.procedure.output(AppProfileResourceSchema).query(() => {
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
  getApiV1Command: t.procedure.output(type(CommandResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Command: t.procedure
    .input(CommandResourceSchema)
    .output(CommandResourceSchema)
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
  getApiV1Customfilter: t.procedure.output(type(CustomFilterResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Customfilter: t.procedure
    .input(CustomFilterResourceSchema)
    .output(CustomFilterResourceSchema)
    .mutation(() => {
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
        'consoleLogLevel?': 'string | null',
        'logSql?': 'boolean',
        'logIndexerResponse?': 'boolean',
        'logRotate?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filterSentryEvents?': 'boolean',
      }),
    )
    .output(DevelopmentConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigDevelopment: t.procedure.output(DevelopmentConfigResourceSchema).query(() => {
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
        'categories?': type(type(DownloadClientCategorySchema).array()).or('null'),
        'supportsCategories?': 'boolean',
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
        'categories?': type(type(DownloadClientCategorySchema).array()).or('null'),
        'supportsCategories?': 'boolean',
      }),
    )
    .output(DownloadClientResourceSchema)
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
        'categories?': type(type(DownloadClientCategorySchema).array()).or('null'),
        'supportsCategories?': 'boolean',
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
        'categories?': type(type(DownloadClientCategorySchema).array()).or('null'),
        'supportsCategories?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigDownloadclientId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(DownloadClientConfigResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1ConfigDownloadclientId: t.procedure
    .input(type({ id: 'string' }))
    .output(DownloadClientConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigDownloadclient: t.procedure.output(DownloadClientConfigResourceSchema).query(() => {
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
        'eventType?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'successful?': 'boolean',
        'downloadId?': 'string',
        'indexerIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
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
        'eventType?': HistoryEventTypeSchema,
      }),
    )
    .output(type(HistoryResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1HistoryIndexer: t.procedure
    .input(
      type({
        'indexerId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'eventType?': HistoryEventTypeSchema,
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(HistoryResourceSchema).array())
    .query(() => {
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
        'historyCleanupDays?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'trustCgnatIpAddresses?': 'boolean',
      }),
    )
    .output(HostConfigResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1ConfigHost: t.procedure.output(HostConfigResourceSchema).query(() => {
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
        'indexerUrls?': 'string[] | null',
        'legacyUrls?': 'string[] | null',
        'definitionName?': 'string | null',
        'description?': 'string | null',
        'language?': 'string | null',
        'encoding?': 'string | null',
        'enable?': 'boolean',
        'redirect?': 'boolean',
        'supportsRss?': 'boolean',
        'supportsSearch?': 'boolean',
        'supportsRedirect?': 'boolean',
        'supportsPagination?': 'boolean',
        'appProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'protocol?': DownloadProtocolSchema,
        'privacy?': IndexerPrivacySchema,
        'capabilities?': IndexerCapabilityResourceSchema,
        'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'downloadClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'added?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'status?': IndexerStatusResourceSchema,
        'sortName?': 'string | null',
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
        'indexerUrls?': 'string[] | null',
        'legacyUrls?': 'string[] | null',
        'definitionName?': 'string | null',
        'description?': 'string | null',
        'language?': 'string | null',
        'encoding?': 'string | null',
        'enable?': 'boolean',
        'redirect?': 'boolean',
        'supportsRss?': 'boolean',
        'supportsSearch?': 'boolean',
        'supportsRedirect?': 'boolean',
        'supportsPagination?': 'boolean',
        'appProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'protocol?': DownloadProtocolSchema,
        'privacy?': IndexerPrivacySchema,
        'capabilities?': IndexerCapabilityResourceSchema,
        'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'downloadClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'added?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'status?': IndexerStatusResourceSchema,
        'sortName?': 'string | null',
      }),
    )
    .output(IndexerResourceSchema)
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
        'indexerUrls?': 'string[] | null',
        'legacyUrls?': 'string[] | null',
        'definitionName?': 'string | null',
        'description?': 'string | null',
        'language?': 'string | null',
        'encoding?': 'string | null',
        'enable?': 'boolean',
        'redirect?': 'boolean',
        'supportsRss?': 'boolean',
        'supportsSearch?': 'boolean',
        'supportsRedirect?': 'boolean',
        'supportsPagination?': 'boolean',
        'appProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'protocol?': DownloadProtocolSchema,
        'privacy?': IndexerPrivacySchema,
        'capabilities?': IndexerCapabilityResourceSchema,
        'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'downloadClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'added?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'status?': IndexerStatusResourceSchema,
        'sortName?': 'string | null',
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
        'indexerUrls?': 'string[] | null',
        'legacyUrls?': 'string[] | null',
        'definitionName?': 'string | null',
        'description?': 'string | null',
        'language?': 'string | null',
        'encoding?': 'string | null',
        'enable?': 'boolean',
        'redirect?': 'boolean',
        'supportsRss?': 'boolean',
        'supportsSearch?': 'boolean',
        'supportsRedirect?': 'boolean',
        'supportsPagination?': 'boolean',
        'appProfileId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'protocol?': DownloadProtocolSchema,
        'privacy?': IndexerPrivacySchema,
        'capabilities?': IndexerCapabilityResourceSchema,
        'priority?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'downloadClientId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'added?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'status?': IndexerStatusResourceSchema,
        'sortName?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerCategories: t.procedure.output(type(IndexerCategorySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1IndexerproxyId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(IndexerProxyResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1IndexerproxyId: t.procedure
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
        'presets?': type(type(IndexerProxyResourceSchema).array()).or('null'),
        'link?': 'string | null',
        'onHealthIssue?': 'boolean',
        'supportsOnHealthIssue?': 'boolean',
        'includeHealthWarnings?': 'boolean',
        'testCommand?': 'string | null',
      }),
    )
    .output(IndexerProxyResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1IndexerproxyId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Indexerproxy: t.procedure.output(type(IndexerProxyResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Indexerproxy: t.procedure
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
        'presets?': type(type(IndexerProxyResourceSchema).array()).or('null'),
        'link?': 'string | null',
        'onHealthIssue?': 'boolean',
        'supportsOnHealthIssue?': 'boolean',
        'includeHealthWarnings?': 'boolean',
        'testCommand?': 'string | null',
      }),
    )
    .output(IndexerProxyResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerproxySchema: t.procedure
    .output(type(IndexerProxyResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1IndexerproxyTest: t.procedure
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
        'presets?': type(type(IndexerProxyResourceSchema).array()).or('null'),
        'link?': 'string | null',
        'onHealthIssue?': 'boolean',
        'supportsOnHealthIssue?': 'boolean',
        'includeHealthWarnings?': 'boolean',
        'testCommand?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1IndexerproxyTestall: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1IndexerproxyActionName: t.procedure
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
        'presets?': type(type(IndexerProxyResourceSchema).array()).or('null'),
        'link?': 'string | null',
        'onHealthIssue?': 'boolean',
        'supportsOnHealthIssue?': 'boolean',
        'includeHealthWarnings?': 'boolean',
        'testCommand?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Indexerstats: t.procedure
    .input(
      type({
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'indexers?': 'string',
        'protocols?': 'string',
        'tags?': 'string',
      }),
    )
    .output(IndexerStatsResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Indexerstatus: t.procedure.output(type(IndexerStatusResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Localization: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1LocalizationOptions: t.procedure
    .output(type(LocalizationOptionSchema).array())
    .query(() => {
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
  getApiV1IndexerIdNewznab: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        't?': 'string',
        'q?': 'string',
        'cat?': 'string',
        'imdbid?': 'string',
        'tmdbid?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'extended?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxage?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minsize?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'maxsize?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'rid?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'tvmazeid?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'traktid?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'tvdbid?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'doubanid?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'season?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ep?': 'string',
        'album?': 'string',
        'artist?': 'string',
        'label?': 'string',
        'track?': 'string',
        'year?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'genre?': 'string',
        'author?': 'string',
        'title?': 'string',
        'publisher?': 'string',
        'configured?': 'string',
        'source?': 'string',
        'host?': 'string',
        'server?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1IndexerIdDownload: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'link?': 'string',
        'file?': 'string',
      }),
    )
    .query(() => {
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
        'onHealthIssue?': 'boolean',
        'onHealthRestored?': 'boolean',
        'onApplicationUpdate?': 'boolean',
        'supportsOnGrab?': 'boolean',
        'includeManualGrabs?': 'boolean',
        'supportsOnHealthIssue?': 'boolean',
        'supportsOnHealthRestored?': 'boolean',
        'includeHealthWarnings?': 'boolean',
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
        'onHealthIssue?': 'boolean',
        'onHealthRestored?': 'boolean',
        'onApplicationUpdate?': 'boolean',
        'supportsOnGrab?': 'boolean',
        'includeManualGrabs?': 'boolean',
        'supportsOnHealthIssue?': 'boolean',
        'supportsOnHealthRestored?': 'boolean',
        'includeHealthWarnings?': 'boolean',
        'supportsOnApplicationUpdate?': 'boolean',
        'testCommand?': 'string | null',
      }),
    )
    .output(NotificationResourceSchema)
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
        'onHealthIssue?': 'boolean',
        'onHealthRestored?': 'boolean',
        'onApplicationUpdate?': 'boolean',
        'supportsOnGrab?': 'boolean',
        'includeManualGrabs?': 'boolean',
        'supportsOnHealthIssue?': 'boolean',
        'supportsOnHealthRestored?': 'boolean',
        'includeHealthWarnings?': 'boolean',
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
        'onHealthIssue?': 'boolean',
        'onHealthRestored?': 'boolean',
        'onApplicationUpdate?': 'boolean',
        'supportsOnGrab?': 'boolean',
        'includeManualGrabs?': 'boolean',
        'supportsOnHealthIssue?': 'boolean',
        'supportsOnHealthRestored?': 'boolean',
        'includeHealthWarnings?': 'boolean',
        'supportsOnApplicationUpdate?': 'boolean',
        'testCommand?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Search: t.procedure
    .input(
      type({
        'query?': 'string',
        'type?': 'string',
        'indexerIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'categories?': type('number.integer >= -2147483648 & number.integer <= 2147483647').array(),
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(ReleaseResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Search: t.procedure
    .input(ReleaseResourceSchema)
    .output(ReleaseResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1SearchBulk: t.procedure
    .input(type(ReleaseResourceSchema).array())
    .output(ReleaseResourceSchema)
    .mutation(() => {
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
  getApiV1Tag: t.procedure.output(type(TagResourceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV1Tag: t.procedure
    .input(TagResourceSchema)
    .output(TagResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagDetailId: t.procedure
    .input(type({ id: 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(TagDetailsResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1TagDetail: t.procedure.output(type(TagDetailsResourceSchema).array()).query(() => {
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
        'uiLanguage?': 'string | null',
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
