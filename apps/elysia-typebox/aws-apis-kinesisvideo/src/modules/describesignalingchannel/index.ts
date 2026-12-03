import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ChannelInfoSchema,
  ChannelNameSchema,
  ChannelTypeSchema,
  ClientLimitExceededExceptionSchema,
  DescribeSignalingChannelOutputSchema,
  InvalidArgumentExceptionSchema,
  MessageTtlSecondsSchema,
  ResourceARNSchema,
  ResourceNotFoundExceptionSchema,
  SingleMasterConfigurationSchema,
  StatusSchema,
  TimestampSchema,
  VersionSchema,
} from '../../components/schemas'
import { DescribesignalingchannelModel } from './model'

export const describesignalingchannel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ChannelInfo: ChannelInfoSchema,
    ChannelName: ChannelNameSchema,
    ChannelType: ChannelTypeSchema,
    ClientLimitExceededException: ClientLimitExceededExceptionSchema,
    DescribeSignalingChannelOutput: DescribeSignalingChannelOutputSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    MessageTtlSeconds: MessageTtlSecondsSchema,
    ResourceARN: ResourceARNSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SingleMasterConfiguration: SingleMasterConfigurationSchema,
    Status: StatusSchema,
    Timestamp: TimestampSchema,
    Version: VersionSchema,
  })
  .post('/describeSignalingChannel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DescribesignalingchannelModel.DescribeSignalingChannelHeaders,
    body: DescribesignalingchannelModel.DescribeSignalingChannelBody,
    response: {
      200: 'DescribeSignalingChannelOutput',
      480: 'InvalidArgumentException',
      481: 'ClientLimitExceededException',
      482: 'ResourceNotFoundException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Returns the most current information about the signaling channel. You must specify either the name or the Amazon Resource Name (ARN) of the channel that you want to describe.',
      operationId: 'DescribeSignalingChannel',
    },
  })
