import { Elysia } from 'elysia'
import {
  ChannelSchema,
  DashPlaylistSettingsSchema,
  HlsPlaylistSettingsSchema,
  ListChannelsResponseSchema,
  LogConfigurationForChannelSchema,
  LogTypeSchema,
  LogTypesSchema,
  ResponseOutputItemSchema,
  ResponseOutputsSchema,
  SlateSourceSchema,
  IntegerSchema,
  ListOfChannelSchema,
  MapOfStringSchema,
  StringSchema,
  TimestampUnixSchema,
} from '../../components/schemas'
import { ChannelsModel } from './model'

export const channels = new Elysia()
  .model({
    Channel: ChannelSchema,
    DashPlaylistSettings: DashPlaylistSettingsSchema,
    HlsPlaylistSettings: HlsPlaylistSettingsSchema,
    ListChannelsResponse: ListChannelsResponseSchema,
    LogConfigurationForChannel: LogConfigurationForChannelSchema,
    LogType: LogTypeSchema,
    LogTypes: LogTypesSchema,
    ResponseOutputItem: ResponseOutputItemSchema,
    ResponseOutputs: ResponseOutputsSchema,
    SlateSource: SlateSourceSchema,
    Integer: IntegerSchema,
    ListOfChannel: ListOfChannelSchema,
    MapOfString: MapOfStringSchema,
    String: StringSchema,
    TimestampUnix: TimestampUnixSchema,
  })
  .get('/channels', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ChannelsModel.ListChannelsQuery,
    headers: ChannelsModel.ListChannelsHeaders,
    response: { 200: 'ListChannelsResponse' },
    detail: {
      tags: [],
      description:
        'Retrieves information about the channels that are associated with the current AWS account.',
      operationId: 'ListChannels',
    },
  })
