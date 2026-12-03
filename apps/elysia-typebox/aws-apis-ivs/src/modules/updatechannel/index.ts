import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ChannelSchema,
  ChannelArnSchema,
  ChannelLatencyModeSchema,
  ChannelNameSchema,
  ChannelRecordingConfigurationArnSchema,
  ChannelTypeSchema,
  ConflictExceptionSchema,
  IngestEndpointSchema,
  InsecureIngestSchema,
  IsAuthorizedSchema,
  PendingVerificationSchema,
  PlaybackURLSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  TagsSchema,
  UpdateChannelResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { UpdatechannelModel } from './model'

export const updatechannel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Channel: ChannelSchema,
    ChannelArn: ChannelArnSchema,
    ChannelLatencyMode: ChannelLatencyModeSchema,
    ChannelName: ChannelNameSchema,
    ChannelRecordingConfigurationArn: ChannelRecordingConfigurationArnSchema,
    ChannelType: ChannelTypeSchema,
    ConflictException: ConflictExceptionSchema,
    IngestEndpoint: IngestEndpointSchema,
    InsecureIngest: InsecureIngestSchema,
    IsAuthorized: IsAuthorizedSchema,
    PendingVerification: PendingVerificationSchema,
    PlaybackURL: PlaybackURLSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    UpdateChannelResponse: UpdateChannelResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/UpdateChannel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdatechannelModel.UpdateChannelHeaders,
    body: UpdatechannelModel.UpdateChannelBody,
    response: {
      200: 'UpdateChannelResponse',
      480: 'ResourceNotFoundException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'PendingVerification',
      484: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        "Updates a channel's configuration. This does not affect an ongoing stream of this channel. You must stop and restart the stream for the changes to take effect.",
      operationId: 'UpdateChannel',
    },
  })
