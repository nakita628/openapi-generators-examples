import { Elysia } from 'elysia'
import {
  ChannelARNInvalidExceptionSchema,
  ChannelAlreadyExistsExceptionSchema,
  ChannelArnSchema,
  ChannelNameSchema,
  ChannelNotFoundExceptionSchema,
  DestinationSchema,
  DestinationTypeSchema,
  DestinationsSchema,
  EventDataStoreARNInvalidExceptionSchema,
  EventDataStoreNotFoundExceptionSchema,
  InactiveEventDataStoreExceptionSchema,
  InvalidEventDataStoreCategoryExceptionSchema,
  InvalidParameterExceptionSchema,
  LocationSchema,
  OperationNotPermittedExceptionSchema,
  SourceSchema,
  UnsupportedOperationExceptionSchema,
  UpdateChannelRequestSchema,
  UpdateChannelResponseSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101UpdatechannelModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Updatechannel = new Elysia()
  .model({
    ChannelARNInvalidException: ChannelARNInvalidExceptionSchema,
    ChannelAlreadyExistsException: ChannelAlreadyExistsExceptionSchema,
    ChannelArn: ChannelArnSchema,
    ChannelName: ChannelNameSchema,
    ChannelNotFoundException: ChannelNotFoundExceptionSchema,
    Destination: DestinationSchema,
    DestinationType: DestinationTypeSchema,
    Destinations: DestinationsSchema,
    EventDataStoreARNInvalidException: EventDataStoreARNInvalidExceptionSchema,
    EventDataStoreNotFoundException: EventDataStoreNotFoundExceptionSchema,
    InactiveEventDataStoreException: InactiveEventDataStoreExceptionSchema,
    InvalidEventDataStoreCategoryException: InvalidEventDataStoreCategoryExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    Location: LocationSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    Source: SourceSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
    UpdateChannelRequest: UpdateChannelRequestSchema,
    UpdateChannelResponse: UpdateChannelResponseSchema,
  })
  .post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.UpdateChannel',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101UpdatechannelModel.UpdateChannelHeaders,
      body: 'UpdateChannelRequest',
      response: {
        200: 'UpdateChannelResponse',
        480: 'ChannelARNInvalidException',
        481: 'ChannelNotFoundException',
        482: 'ChannelAlreadyExistsException',
        483: 'EventDataStoreARNInvalidException',
        484: 'EventDataStoreNotFoundException',
        485: 'InvalidEventDataStoreCategoryException',
        486: 'InactiveEventDataStoreException',
        487: 'InvalidParameterException',
        488: 'OperationNotPermittedException',
        489: 'UnsupportedOperationException',
      },
      detail: {
        tags: [],
        description: 'Updates a channel specified by a required channel ARN or UUID.',
        operationId: 'UpdateChannel',
      },
    },
  )
