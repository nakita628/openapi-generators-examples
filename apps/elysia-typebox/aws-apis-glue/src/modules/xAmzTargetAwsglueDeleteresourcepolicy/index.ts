import { Elysia } from 'elysia'
import {
  ConditionCheckFailureExceptionSchema,
  DeleteResourcePolicyRequestSchema,
  DeleteResourcePolicyResponseSchema,
  EntityNotFoundExceptionSchema,
  GlueResourceArnSchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeleteresourcepolicyModel } from './model'

export const xAmzTargetAwsglueDeleteresourcepolicy = new Elysia()
  .model({
    ConditionCheckFailureException: ConditionCheckFailureExceptionSchema,
    DeleteResourcePolicyRequest: DeleteResourcePolicyRequestSchema,
    DeleteResourcePolicyResponse: DeleteResourcePolicyResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GlueResourceArn: GlueResourceArnSchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeleteresourcepolicyModel.DeleteResourcePolicyHeaders,
    body: 'DeleteResourcePolicyRequest',
    response: {
      200: 'DeleteResourcePolicyResponse',
      480: 'EntityNotFoundException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
      483: 'InvalidInputException',
      484: 'ConditionCheckFailureException',
    },
    detail: {
      tags: [],
      description: 'Deletes a specified policy.',
      operationId: 'DeleteResourcePolicy',
    },
  })
