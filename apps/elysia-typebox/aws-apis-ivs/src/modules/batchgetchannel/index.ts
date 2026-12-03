import { Elysia } from 'elysia'
import {
  BatchErrorSchema,
  BatchErrorsSchema,
  BatchGetChannelResponseSchema,
  ChannelSchema,
  ChannelArnSchema,
  ChannelLatencyModeSchema,
  ChannelNameSchema,
  ChannelRecordingConfigurationArnSchema,
  ChannelTypeSchema,
  ChannelsSchema,
  IngestEndpointSchema,
  InsecureIngestSchema,
  IsAuthorizedSchema,
  PlaybackURLSchema,
  ResourceArnSchema,
  TagValueSchema,
  TagsSchema,
  ErrorCodeSchema,
  ErrorMessageSchema,
} from '../../components/schemas'
import { BatchgetchannelModel } from './model'

export const batchgetchannel = new Elysia()
  .model({
    BatchError: BatchErrorSchema,
    BatchErrors: BatchErrorsSchema,
    BatchGetChannelResponse: BatchGetChannelResponseSchema,
    Channel: ChannelSchema,
    ChannelArn: ChannelArnSchema,
    ChannelLatencyMode: ChannelLatencyModeSchema,
    ChannelName: ChannelNameSchema,
    ChannelRecordingConfigurationArn: ChannelRecordingConfigurationArnSchema,
    ChannelType: ChannelTypeSchema,
    Channels: ChannelsSchema,
    IngestEndpoint: IngestEndpointSchema,
    InsecureIngest: InsecureIngestSchema,
    IsAuthorized: IsAuthorizedSchema,
    PlaybackURL: PlaybackURLSchema,
    ResourceArn: ResourceArnSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    ErrorCode: ErrorCodeSchema,
    ErrorMessage: ErrorMessageSchema,
  })
  .post('/BatchGetChannel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: BatchgetchannelModel.BatchGetChannelHeaders,
    body: BatchgetchannelModel.BatchGetChannelBody,
    response: { 200: 'BatchGetChannelResponse' },
    detail: {
      tags: [],
      description: 'Performs <a>GetChannel</a> on multiple ARNs simultaneously.',
      operationId: 'BatchGetChannel',
    },
  })
