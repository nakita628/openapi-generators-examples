import { Elysia } from 'elysia'
import {
  DeleteSubscriptionRequestSchema,
  DeleteSubscriptionResponseSchema,
  InternalErrorExceptionSchema,
  LockedSubscriptionExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616DeletesubscriptionModel } from './model'

export const xAmzTargetAwsshield20160616Deletesubscription = new Elysia()
  .model({
    DeleteSubscriptionRequest: DeleteSubscriptionRequestSchema,
    DeleteSubscriptionResponse: DeleteSubscriptionResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    LockedSubscriptionException: LockedSubscriptionExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.DeleteSubscription', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsshield20160616DeletesubscriptionModel.DeleteSubscriptionHeaders,
    body: 'DeleteSubscriptionRequest',
    response: {
      200: 'DeleteSubscriptionResponse',
      480: 'InternalErrorException',
      481: 'LockedSubscriptionException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Removes Shield Advanced from an account. Shield Advanced requires a 1-year subscription commitment. You cannot delete a subscription prior to the completion of that commitment. ',
      operationId: 'DeleteSubscription',
    },
  })
