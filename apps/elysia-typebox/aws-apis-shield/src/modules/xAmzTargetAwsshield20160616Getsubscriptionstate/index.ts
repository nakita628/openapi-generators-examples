import { Elysia } from 'elysia'
import {
  GetSubscriptionStateRequestSchema,
  GetSubscriptionStateResponseSchema,
  InternalErrorExceptionSchema,
  SubscriptionStateSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616GetsubscriptionstateModel } from './model'

export const xAmzTargetAwsshield20160616Getsubscriptionstate = new Elysia()
  .model({
    GetSubscriptionStateRequest: GetSubscriptionStateRequestSchema,
    GetSubscriptionStateResponse: GetSubscriptionStateResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    SubscriptionState: SubscriptionStateSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.GetSubscriptionState', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsshield20160616GetsubscriptionstateModel.GetSubscriptionStateHeaders,
    body: 'GetSubscriptionStateRequest',
    response: { 200: 'GetSubscriptionStateResponse', 480: 'InternalErrorException' },
    detail: {
      tags: [],
      description:
        'Returns the <code>SubscriptionState</code>, either <code>Active</code> or <code>Inactive</code>.',
      operationId: 'GetSubscriptionState',
    },
  })
