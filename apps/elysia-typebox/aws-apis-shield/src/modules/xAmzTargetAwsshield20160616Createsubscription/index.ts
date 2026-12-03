import { Elysia } from 'elysia'
import {
  CreateSubscriptionRequestSchema,
  CreateSubscriptionResponseSchema,
  InternalErrorExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616CreatesubscriptionModel } from './model'

export const xAmzTargetAwsshield20160616Createsubscription = new Elysia()
  .model({
    CreateSubscriptionRequest: CreateSubscriptionRequestSchema,
    CreateSubscriptionResponse: CreateSubscriptionResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.CreateSubscription', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsshield20160616CreatesubscriptionModel.CreateSubscriptionHeaders,
    body: 'CreateSubscriptionRequest',
    response: {
      200: 'CreateSubscriptionResponse',
      480: 'InternalErrorException',
      481: 'ResourceAlreadyExistsException',
    },
    detail: {
      tags: [],
      description:
        "<p>Activates Shield Advanced for an account.</p> <note> <p>For accounts that are members of an Organizations organization, Shield Advanced subscriptions are billed against the organization's payer account, regardless of whether the payer account itself is subscribed. </p> </note> <p>When you initially create a subscription, your subscription is set to be automatically renewed at the end of the existing subscription period. You can change this by submitting an <code>UpdateSubscription</code> request. </p>",
      operationId: 'CreateSubscription',
    },
  })
