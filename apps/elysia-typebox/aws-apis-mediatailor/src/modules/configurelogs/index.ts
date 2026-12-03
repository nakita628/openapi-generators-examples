import { Elysia } from 'elysia'
import {
  ConfigureLogsForChannelResponseSchema,
  ConfigureLogsForPlaybackConfigurationResponseSchema,
  LogTypeSchema,
  LogTypesSchema,
  IntegerSchema,
  StringSchema,
} from '../../components/schemas'
import { ConfigurelogsModel } from './model'

export const configurelogs = new Elysia()
  .model({
    ConfigureLogsForChannelResponse: ConfigureLogsForChannelResponseSchema,
    ConfigureLogsForPlaybackConfigurationResponse:
      ConfigureLogsForPlaybackConfigurationResponseSchema,
    LogType: LogTypeSchema,
    LogTypes: LogTypesSchema,
    Integer: IntegerSchema,
    String: StringSchema,
  })
  .put('/configureLogs/channel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ConfigurelogsModel.ConfigureLogsForChannelHeaders,
    body: ConfigurelogsModel.ConfigureLogsForChannelBody,
    response: { 200: 'ConfigureLogsForChannelResponse' },
    detail: {
      tags: [],
      description: 'Configures Amazon CloudWatch log settings for a channel.',
      operationId: 'ConfigureLogsForChannel',
    },
  })
  .put('/configureLogs/playbackConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ConfigurelogsModel.ConfigureLogsForPlaybackConfigurationHeaders,
    body: ConfigurelogsModel.ConfigureLogsForPlaybackConfigurationBody,
    response: { 200: 'ConfigureLogsForPlaybackConfigurationResponse' },
    detail: {
      tags: [],
      description: 'Amazon CloudWatch log settings for a playback configuration.',
      operationId: 'ConfigureLogsForPlaybackConfiguration',
    },
  })
