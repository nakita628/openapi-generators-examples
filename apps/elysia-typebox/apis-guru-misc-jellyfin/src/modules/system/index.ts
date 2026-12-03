import { Elysia, t } from 'elysia'
import {
  ActivityLogEntrySchema,
  ActivityLogEntryQueryResultSchema,
  ArchitectureSchema,
  EndPointInfoSchema,
  FFmpegLocationSchema,
  ImageSavingConventionSchema,
  InstallationInfoSchema,
  LogFileSchema,
  LogLevelSchema,
  MediaEncoderPathDtoSchema,
  MetadataOptionsSchema,
  NameValuePairSchema,
  PathSubstitutionSchema,
  PublicSystemInfoSchema,
  RepositoryInfoSchema,
  ServerConfigurationSchema,
  SystemInfoSchema,
  VersionSchema,
  WakeOnLanInfoSchema,
} from '../../components/schemas'
import { SystemModel } from './model'

export const system = new Elysia()
  .model({
    ActivityLogEntry: ActivityLogEntrySchema,
    ActivityLogEntryQueryResult: ActivityLogEntryQueryResultSchema,
    Architecture: ArchitectureSchema,
    EndPointInfo: EndPointInfoSchema,
    FFmpegLocation: FFmpegLocationSchema,
    ImageSavingConvention: ImageSavingConventionSchema,
    InstallationInfo: InstallationInfoSchema,
    LogFile: LogFileSchema,
    LogLevel: LogLevelSchema,
    MediaEncoderPathDto: MediaEncoderPathDtoSchema,
    MetadataOptions: MetadataOptionsSchema,
    NameValuePair: NameValuePairSchema,
    PathSubstitution: PathSubstitutionSchema,
    PublicSystemInfo: PublicSystemInfoSchema,
    RepositoryInfo: RepositoryInfoSchema,
    ServerConfiguration: ServerConfigurationSchema,
    SystemInfo: SystemInfoSchema,
    Version: VersionSchema,
    WakeOnLanInfo: WakeOnLanInfoSchema,
  })
  .get('/System/ActivityLog/Entries', ({ query }) => { throw new Error('Not implemented') }, {
    query: SystemModel.GetLogEntriesQuery,
    response: { 200: 'ActivityLogEntryQueryResult', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['ActivityLog'],
      summary: 'Gets activity log entries.',
      operationId: 'GetLogEntries',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/System/Configuration', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ServerConfiguration', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Configuration'],
      summary: 'Gets application configuration.',
      operationId: 'GetConfiguration',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/System/Configuration', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ServerConfiguration',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Configuration'],
      summary: 'Updates application configuration.',
      operationId: 'UpdateConfiguration',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/System/Configuration/MetadataOptions/Default', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MetadataOptions', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Configuration'],
      summary: 'Gets a default MetadataOptions object.',
      operationId: 'GetDefaultMetadataOptions',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/System/Configuration/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: SystemModel.GetNamedConfigurationParams,
    response: { 200: SystemModel.GetNamedConfigurationResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Configuration'],
      summary: 'Gets a named configuration.',
      operationId: 'GetNamedConfiguration',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/System/Configuration/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: SystemModel.UpdateNamedConfigurationParams,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Configuration'],
      summary: 'Updates named configuration.',
      operationId: 'UpdateNamedConfiguration',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/System/Endpoint', () => { throw new Error('Not implemented') }, {
    response: { 200: 'EndPointInfo', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Gets information about the request endpoint.',
      operationId: 'GetEndpointInfo',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/System/Info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemInfo', 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Gets information about the server.',
      operationId: 'GetSystemInfo',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/System/Info/Public', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PublicSystemInfo' },
    detail: {
      tags: ['System'],
      summary: 'Gets public information about the server.',
      operationId: 'GetPublicSystemInfo',
    },
  })
  .get('/System/Logs', () => { throw new Error('Not implemented') }, {
    response: { 200: SystemModel.GetServerLogsResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Gets a list of available server log files.',
      operationId: 'GetServerLogs',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/System/Logs/Log', ({ query }) => { throw new Error('Not implemented') }, {
    query: SystemModel.GetLogFileQuery,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Gets a log file.',
      operationId: 'GetLogFile',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/System/MediaEncoder/Path', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MediaEncoderPathDto',
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Configuration'],
      summary: 'Updates the path to the media encoder.',
      operationId: 'UpdateMediaEncoderPath',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/System/Ping', () => { throw new Error('Not implemented') }, {
    response: { 200: SystemModel.GetPingSystemResponse200 },
    detail: { tags: ['System'], summary: 'Pings the system.', operationId: 'GetPingSystem' },
  })
  .post('/System/Ping', () => { throw new Error('Not implemented') }, {
    response: { 200: SystemModel.PostPingSystemResponse200 },
    detail: { tags: ['System'], summary: 'Pings the system.', operationId: 'PostPingSystem' },
  })
  .post('/System/Restart', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Restarts the application.',
      operationId: 'RestartApplication',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .post('/System/Shutdown', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Shuts down the application.',
      operationId: 'ShutdownApplication',
      security: [{ CustomAuthentication: [] }],
    },
  })
  .get('/System/WakeOnLanInfo', () => { throw new Error('Not implemented') }, {
    response: { 200: SystemModel.GetWakeOnLanInfoResponse200, 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['System'],
      summary: 'Gets wake on lan information.',
      operationId: 'GetWakeOnLanInfo',
      security: [{ CustomAuthentication: [] }],
    },
  })
