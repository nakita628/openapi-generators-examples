import { Elysia, t } from 'elysia'
import {
  DeleteNotificationChannelRequestSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101DeletenotificationchannelModel } from './model'

export const xAmzTargetAwsfms20180101Deletenotificationchannel = new Elysia()
  .model({
    DeleteNotificationChannelRequest: DeleteNotificationChannelRequestSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsfms20180101DeletenotificationchannelModel.DeleteNotificationChannelHeaders,
    body: 'DeleteNotificationChannelRequest',
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidOperationException',
      482: 'InternalErrorException',
    },
    detail: {
      tags: [],
      description:
        'Deletes an Firewall Manager association with the IAM role and the Amazon Simple Notification Service (SNS) topic that is used to record Firewall Manager SNS logs.',
      operationId: 'DeleteNotificationChannel',
    },
  })
