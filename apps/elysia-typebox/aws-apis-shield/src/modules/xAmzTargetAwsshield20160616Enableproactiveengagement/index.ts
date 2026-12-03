import { Elysia } from 'elysia'
import {
  EnableProactiveEngagementRequestSchema,
  EnableProactiveEngagementResponseSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  OptimisticLockExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsshield20160616EnableproactiveengagementModel } from './model'

export const xAmzTargetAwsshield20160616Enableproactiveengagement = new Elysia()
  .model({
    EnableProactiveEngagementRequest: EnableProactiveEngagementRequestSchema,
    EnableProactiveEngagementResponse: EnableProactiveEngagementResponseSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    OptimisticLockException: OptimisticLockExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsshield20160616EnableproactiveengagementModel.EnableProactiveEngagementHeaders,
    body: 'EnableProactiveEngagementRequest',
    response: {
      200: 'EnableProactiveEngagementResponse',
      480: 'InternalErrorException',
      481: 'InvalidOperationException',
      482: 'InvalidParameterException',
      483: 'ResourceNotFoundException',
      484: 'OptimisticLockException',
    },
    detail: {
      tags: [],
      description:
        'Authorizes the Shield Response Team (SRT) to use email and phone to notify contacts about escalations to the SRT and to initiate proactive customer support.',
      operationId: 'EnableProactiveEngagement',
    },
  })
