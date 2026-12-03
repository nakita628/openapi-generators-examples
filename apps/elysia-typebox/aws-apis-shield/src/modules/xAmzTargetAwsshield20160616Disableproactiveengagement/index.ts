import { Elysia } from 'elysia'
import {
  DisableProactiveEngagementRequestSchema,
  DisableProactiveEngagementResponseSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  OptimisticLockExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616DisableproactiveengagementModel } from './model'

export const xAmzTargetAwsshield20160616Disableproactiveengagement = new Elysia()
  .model({
    DisableProactiveEngagementRequest: DisableProactiveEngagementRequestSchema,
    DisableProactiveEngagementResponse: DisableProactiveEngagementResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OptimisticLockException: OptimisticLockExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.DisableProactiveEngagement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsshield20160616DisableproactiveengagementModel.DisableProactiveEngagementHeaders,
    body: 'DisableProactiveEngagementRequest',
    response: {
      200: 'DisableProactiveEngagementResponse',
      480: 'InternalErrorException',
      481: 'InvalidOperationException',
      482: 'InvalidParameterException',
      483: 'ResourceNotFoundException',
      484: 'OptimisticLockException',
    },
    detail: {
      tags: [],
      description:
        'Removes authorization from the Shield Response Team (SRT) to notify contacts about escalations to the SRT and to initiate proactive customer support.',
      operationId: 'DisableProactiveEngagement',
    },
  })
