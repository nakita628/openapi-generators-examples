import { Elysia, t } from 'elysia'
import {
  ActivityLogEntrySchema,
  ActivityLogEntryQueryResultSchema,
  BrandingOptionsDtoSchema,
  CastReceiverApplicationSchema,
  EndPointInfoSchema,
  FolderStorageDtoSchema,
  ImageResolutionSchema,
  ImageSavingConventionSchema,
  InstallationInfoSchema,
  LibraryStorageDtoSchema,
  LogFileSchema,
  LogLevelSchema,
  MetadataOptionsSchema,
  NameValuePairSchema,
  PackageInfoSchema,
  PathSubstitutionSchema,
  ProblemDetailsSchema,
  ProcessPriorityClassSchema,
  PublicSystemInfoSchema,
  RepositoryInfoSchema,
  ServerConfigurationSchema,
  SystemInfoSchema,
  SystemStorageDtoSchema,
  TrickplayOptionsSchema,
  TrickplayScanBehaviorSchema,
  VersionInfoSchema,
} from '../../components/schemas'
import { SystemModel } from './model'

export const system = new Elysia()
  .model({
    ActivityLogEntry: ActivityLogEntrySchema,
    ActivityLogEntryQueryResult: ActivityLogEntryQueryResultSchema,
    BrandingOptionsDto: BrandingOptionsDtoSchema,
    CastReceiverApplication: CastReceiverApplicationSchema,
    EndPointInfo: EndPointInfoSchema,
    FolderStorageDto: FolderStorageDtoSchema,
    ImageResolution: ImageResolutionSchema,
    ImageSavingConvention: ImageSavingConventionSchema,
    InstallationInfo: InstallationInfoSchema,
    LibraryStorageDto: LibraryStorageDtoSchema,
    LogFile: LogFileSchema,
    LogLevel: LogLevelSchema,
    MetadataOptions: MetadataOptionsSchema,
    NameValuePair: NameValuePairSchema,
    PackageInfo: PackageInfoSchema,
    PathSubstitution: PathSubstitutionSchema,
    ProblemDetails: ProblemDetailsSchema,
    ProcessPriorityClass: ProcessPriorityClassSchema,
    PublicSystemInfo: PublicSystemInfoSchema,
    RepositoryInfo: RepositoryInfoSchema,
    ServerConfiguration: ServerConfigurationSchema,
    SystemInfo: SystemInfoSchema,
    SystemStorageDto: SystemStorageDtoSchema,
    TrickplayOptions: TrickplayOptionsSchema,
    TrickplayScanBehavior: TrickplayScanBehaviorSchema,
    VersionInfo: VersionInfoSchema,
  })
  .get('/System/ActivityLog/Entries', ({ query }) => { throw new Error('Not implemented') }, {
    query: SystemModel.GetLogEntriesQuery,
    response: { 200: 'ActivityLogEntryQueryResult', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Gets activity log entries.',
      operationId: 'GetLogEntries',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/System/Configuration', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerConfiguration', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Gets application configuration.',
      operationId: 'GetConfiguration',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .post('/System/Configuration', ({ body }) => { throw new Error('Not implemented') }, {
    body: SystemModel.UpdateConfigurationBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Updates application configuration.',
      operationId: 'UpdateConfiguration',
      security: [{ CustomAuthentication: ['RequiresElevation', 'DefaultAuthorization'] }],
    },
  })
  .get('/System/Configuration/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: SystemModel.GetNamedConfigurationParams,
    response: {
      200: SystemModel.GetNamedConfigurationResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['System'],
      summary: 'Gets a named configuration.',
      operationId: 'GetNamedConfiguration',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .post('/System/Configuration/:key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SystemModel.UpdateNamedConfigurationParams,
    body: SystemModel.UpdateNamedConfigurationBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Updates named configuration.',
      operationId: 'UpdateNamedConfiguration',
      security: [{ CustomAuthentication: ['RequiresElevation', 'DefaultAuthorization'] }],
    },
  })
  .post('/System/Configuration/Branding', ({ body }) => { throw new Error('Not implemented') }, {
    body: SystemModel.UpdateBrandingConfigurationBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Updates branding configuration.',
      operationId: 'UpdateBrandingConfiguration',
      security: [{ CustomAuthentication: ['RequiresElevation', 'DefaultAuthorization'] }],
    },
  })
  .get('/System/Configuration/MetadataOptions/Default', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MetadataOptions', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Gets a default MetadataOptions object.',
      operationId: 'GetDefaultMetadataOptions',
      security: [{ CustomAuthentication: ['RequiresElevation', 'DefaultAuthorization'] }],
    },
  })
  .get('/System/Endpoint', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EndPointInfo', 401: t.Void(), 403: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Gets information about the request endpoint.',
      operationId: 'GetEndpointInfo',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .get('/System/Info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemInfo', 401: t.Void(), 403: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Gets information about the server.',
      operationId: 'GetSystemInfo',
      security: [
        { CustomAuthentication: ['FirstTimeSetupOrIgnoreParentalControl', 'DefaultAuthorization'] },
      ],
    },
  })
  .get('/System/Info/Public', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PublicSystemInfo', 503: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Gets public information about the server.',
      operationId: 'GetPublicSystemInfo',
    },
  })
  .get('/System/Info/Storage', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemStorageDto', 401: t.Void(), 403: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Gets information about the server.',
      operationId: 'GetSystemStorage',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/System/Logs', () => { throw new Error('Not implemented') }, {
    response: {
      200: SystemModel.GetServerLogsResponse200,
      401: t.Void(),
      403: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['System'],
      summary: 'Gets a list of available server log files.',
      operationId: 'GetServerLogs',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/System/Logs/Log', ({ query }) => { throw new Error('Not implemented') }, {
    query: SystemModel.GetLogFileQuery,
    response: {
      200: t.Void(),
      401: t.Void(),
      403: 'ProblemDetails',
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['System'],
      summary: 'Gets a log file.',
      operationId: 'GetLogFile',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .get('/System/Ping', () => { throw new Error('Not implemented') }, {
    response: { 200: SystemModel.GetPingSystemResponse200, 503: t.Void() },
    detail: { tags: ['System'], summary: 'Pings the system.', operationId: 'GetPingSystem' },
  })
  .post('/System/Ping', () => { throw new Error('Not implemented') }, {
    response: { 200: SystemModel.PostPingSystemResponse200, 503: t.Void() },
    detail: { tags: ['System'], summary: 'Pings the system.', operationId: 'PostPingSystem' },
  })
  .post('/System/Restart', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 403: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Restarts the application.',
      operationId: 'RestartApplication',
      security: [{ CustomAuthentication: ['LocalAccessOrRequiresElevation'] }],
    },
  })
  .post('/System/Shutdown', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 403: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Shuts down the application.',
      operationId: 'ShutdownApplication',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
