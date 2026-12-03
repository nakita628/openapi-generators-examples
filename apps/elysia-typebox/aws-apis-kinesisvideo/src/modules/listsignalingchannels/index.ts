import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ChannelInfoSchema,
  ChannelInfoListSchema,
  ChannelNameSchema,
  ChannelTypeSchema,
  ClientLimitExceededExceptionSchema,
  ComparisonOperatorSchema,
  InvalidArgumentExceptionSchema,
  ListSignalingChannelsOutputSchema,
  MessageTtlSecondsSchema,
  NextTokenSchema,
  ResourceARNSchema,
  SingleMasterConfigurationSchema,
  StatusSchema,
  TimestampSchema,
  VersionSchema,
} from '../../components/schemas'
import { ListsignalingchannelsModel } from './model'

export const listsignalingchannels = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ChannelInfo: ChannelInfoSchema,
    ChannelInfoList: ChannelInfoListSchema,
    ChannelName: ChannelNameSchema,
    ChannelType: ChannelTypeSchema,
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    ComparisonOperator: ComparisonOperatorSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ListSignalingChannelsOutput: ListSignalingChannelsOutputSchema,
    MessageTtlSeconds: MessageTtlSecondsSchema,
    NextToken: NextTokenSchema,
    ResourceARN: ResourceARNSchema,
    SingleMasterConfiguration: SingleMasterConfigurationSchema,
    Status: StatusSchema,
    Timestamp: TimestampSchema,
    Version: VersionSchema,
  })
  .post('/listSignalingChannels', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListsignalingchannelsModel.ListSignalingChannelsQuery,
    headers: ListsignalingchannelsModel.ListSignalingChannelsHeaders,
    body: ListsignalingchannelsModel.ListSignalingChannelsBody,
    response: {
      200: 'ListSignalingChannelsOutput',
      480: 'InvalidArgumentException',
      481: 'ClientLimitExceededException',
      482: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Returns an array of <code>ChannelInfo</code> objects. Each object describes a signaling channel. To retrieve only those channels that satisfy a specific condition, you can specify a <code>ChannelNameCondition</code>.',
      operationId: 'ListSignalingChannels',
    },
  })
