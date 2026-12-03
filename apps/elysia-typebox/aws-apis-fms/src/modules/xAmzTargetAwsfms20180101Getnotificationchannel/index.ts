import { Elysia } from 'elysia'
import {
  GetNotificationChannelRequestSchema,
  GetNotificationChannelResponseSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101GetnotificationchannelModel } from './model'

export const xAmzTargetAwsfms20180101Getnotificationchannel = new Elysia()
  .model({
    GetNotificationChannelRequest: GetNotificationChannelRequestSchema,
    GetNotificationChannelResponse: GetNotificationChannelResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsfms20180101GetnotificationchannelModel.GetNotificationChannelHeaders,
    body: 'GetNotificationChannelRequest',
    response: {
      200: 'GetNotificationChannelResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidOperationException',
      482: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        'Information about the Amazon Simple Notification Service (SNS) topic that is used to record Firewall Manager SNS logs.',
      operationId: 'GetNotificationChannel',
    },
  })
