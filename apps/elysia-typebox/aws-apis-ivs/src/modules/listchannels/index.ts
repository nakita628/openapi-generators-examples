import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ChannelArnSchema,
  ChannelLatencyModeSchema,
  ChannelListSchema,
  ChannelNameSchema,
  ChannelRecordingConfigurationArnSchema,
  ChannelSummarySchema,
  ConflictExceptionSchema,
  InsecureIngestSchema,
  IsAuthorizedSchema,
  ListChannelsResponseSchema,
  PaginationTokenSchema,
  TagValueSchema,
  TagsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListchannelsModel } from './model'

export const listchannels = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ChannelArn: ChannelArnSchema,
    ChannelLatencyMode: ChannelLatencyModeSchema,
    ChannelList: ChannelListSchema,
    ChannelName: ChannelNameSchema,
    ChannelRecordingConfigurationArn: ChannelRecordingConfigurationArnSchema,
    ChannelSummary: ChannelSummarySchema,
    ConflictException: ConflictExceptionSchema,
    InsecureIngest: InsecureIngestSchema,
    IsAuthorized: IsAuthorizedSchema,
    ListChannelsResponse: ListChannelsResponseSchema,
    PaginationToken: PaginationTokenSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/ListChannels', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListchannelsModel.ListChannelsQuery,
    headers: ListchannelsModel.ListChannelsHeaders,
    body: ListchannelsModel.ListChannelsBody,
    response: {
      200: 'ListChannelsResponse',
      480: 'AccessDeniedException',
      481: 'ValidationException',
      482: 'ConflictException',
    },
    detail: {
      tags: [],
      description:
        'Gets summary information about all channels in your account, in the Amazon Web Services region where the API request is processed. This list can be filtered to match a specified name or recording-configuration ARN. Filters are mutually exclusive and cannot be used together. If you try to use both filters, you will get an error (409 ConflictException).',
      operationId: 'ListChannels',
    },
  })
