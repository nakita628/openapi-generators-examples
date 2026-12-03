import { Elysia } from 'elysia'
import {
  AutoRenewSchema,
  InternalErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  LockedSubscriptionExceptionSchema,
  OptimisticLockExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateSubscriptionRequestSchema,
  UpdateSubscriptionResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616UpdatesubscriptionModel } from './model'

export const xAmzTargetAwsshield20160616Updatesubscription = new Elysia()
  .model({
    AutoRenew: AutoRenewSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LockedSubscriptionException: LockedSubscriptionExceptionSchema,
    OptimisticLockException: OptimisticLockExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateSubscriptionRequest: UpdateSubscriptionRequestSchema,
    UpdateSubscriptionResponse: UpdateSubscriptionResponseSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.UpdateSubscription', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsshield20160616UpdatesubscriptionModel.UpdateSubscriptionHeaders,
    body: 'UpdateSubscriptionRequest',
    response: {
      200: 'UpdateSubscriptionResponse',
      480: 'InternalErrorException',
      481: 'LockedSubscriptionException',
      482: 'ResourceNotFoundException',
      483: 'InvalidParameterException',
      484: 'OptimisticLockException',
    },
    detail: {
      tags: [],
      description:
        "<p>Updates the details of an existing subscription. Only enter values for parameters you want to change. Empty parameters are not updated.</p> <note> <p>For accounts that are members of an Organizations organization, Shield Advanced subscriptions are billed against the organization's payer account, regardless of whether the payer account itself is subscribed. </p> </note>",
      operationId: 'UpdateSubscription',
    },
  })
