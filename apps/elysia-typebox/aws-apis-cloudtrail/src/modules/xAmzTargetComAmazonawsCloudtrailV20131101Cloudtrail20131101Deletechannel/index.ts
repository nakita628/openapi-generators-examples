import { Elysia } from 'elysia'
import {
  ChannelARNInvalidExceptionSchema,
  ChannelArnSchema,
  ChannelNotFoundExceptionSchema,
  DeleteChannelRequestSchema,
  DeleteChannelResponseSchema,
  OperationNotPermittedExceptionSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101DeletechannelModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Deletechannel = new Elysia()
  .model({
    ChannelARNInvalidException: ChannelARNInvalidExceptionSchema,
    ChannelArn: ChannelArnSchema,
    ChannelNotFoundException: ChannelNotFoundExceptionSchema,
    DeleteChannelRequest: DeleteChannelRequestSchema,
    DeleteChannelResponse: DeleteChannelResponseSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.DeleteChannel',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101DeletechannelModel.DeleteChannelHeaders,
      body: 'DeleteChannelRequest',
      response: {
        200: 'DeleteChannelResponse',
        480: 'ChannelARNInvalidException',
        481: 'ChannelNotFoundException',
        482: 'OperationNotPermittedException',
        483: 'UnsupportedOperationException',
      },
      detail: { tags: [], description: 'Deletes a channel.', operationId: 'DeleteChannel' },
    },
  )
