import { Elysia } from 'elysia'
import {
  ChannelSchema,
  ChannelArnSchema,
  ChannelNameSchema,
  ChannelsSchema,
  InvalidNextTokenExceptionSchema,
  ListChannelsMaxResultsCountSchema,
  ListChannelsRequestSchema,
  ListChannelsResponseSchema,
  OperationNotPermittedExceptionSchema,
  PaginationTokenSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListchannelsModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Listchannels = new Elysia()
  .model({
    Channel: ChannelSchema,
    ChannelArn: ChannelArnSchema,
    ChannelName: ChannelNameSchema,
    Channels: ChannelsSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListChannelsMaxResultsCount: ListChannelsMaxResultsCountSchema,
    ListChannelsRequest: ListChannelsRequestSchema,
    ListChannelsResponse: ListChannelsResponseSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    PaginationToken: PaginationTokenSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListChannels',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListchannelsModel.ListChannelsQuery,
      headers:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListchannelsModel.ListChannelsHeaders,
      body: 'ListChannelsRequest',
      response: {
        200: 'ListChannelsResponse',
        480: 'InvalidNextTokenException',
        481: 'OperationNotPermittedException',
        482: 'UnsupportedOperationException',
      },
      detail: {
        tags: [],
        description: ' Lists the channels in the current account, and their source names. ',
        operationId: 'ListChannels',
      },
    },
  )
