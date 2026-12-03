import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ChannelSchema,
  ChannelArnSchema,
  ChannelLatencyModeSchema,
  ChannelNameSchema,
  ChannelRecordingConfigurationArnSchema,
  ChannelTypeSchema,
  GetChannelResponseSchema,
  IngestEndpointSchema,
  InsecureIngestSchema,
  IsAuthorizedSchema,
  PlaybackURLSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  TagsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { GetchannelModel } from './model'

export const getchannel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Channel: ChannelSchema,
    ChannelArn: ChannelArnSchema,
    ChannelLatencyMode: ChannelLatencyModeSchema,
    ChannelName: ChannelNameSchema,
    ChannelRecordingConfigurationArn: ChannelRecordingConfigurationArnSchema,
    ChannelType: ChannelTypeSchema,
    GetChannelResponse: GetChannelResponseSchema,
    IngestEndpoint: IngestEndpointSchema,
    InsecureIngest: InsecureIngestSchema,
    IsAuthorized: IsAuthorizedSchema,
    PlaybackURL: PlaybackURLSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/GetChannel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetchannelModel.GetChannelHeaders,
    body: GetchannelModel.GetChannelBody,
    response: {
      200: 'GetChannelResponse',
      480: 'ResourceNotFoundException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Gets the channel configuration for the specified channel ARN. See also <a>BatchGetChannel</a>.',
      operationId: 'GetChannel',
    },
  })
