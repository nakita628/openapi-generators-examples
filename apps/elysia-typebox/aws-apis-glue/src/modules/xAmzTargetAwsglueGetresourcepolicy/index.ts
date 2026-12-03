import { Elysia } from 'elysia'
import {
  EntityNotFoundExceptionSchema,
  GetResourcePolicyRequestSchema,
  GetResourcePolicyResponseSchema,
  GlueResourceArnSchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  PolicyJsonStringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetresourcepolicyModel } from './model'

export const xAmzTargetAwsglueGetresourcepolicy = new Elysia()
  .model({
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetResourcePolicyRequest: GetResourcePolicyRequestSchema,
    GetResourcePolicyResponse: GetResourcePolicyResponseSchema,
    GlueResourceArn: GlueResourceArnSchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PolicyJsonString: PolicyJsonStringSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueGetresourcepolicyModel.GetResourcePolicyHeaders,
    body: 'GetResourcePolicyRequest',
    response: {
      200: 'GetResourcePolicyResponse',
      480: 'EntityNotFoundException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
      483: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a specified resource policy.',
      operationId: 'GetResourcePolicy',
    },
  })
