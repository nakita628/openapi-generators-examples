import { Elysia } from 'elysia'
import {
  ConditionCheckFailureExceptionSchema,
  EnableHybridValuesSchema,
  EntityNotFoundExceptionSchema,
  ExistConditionSchema,
  GlueResourceArnSchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  PolicyJsonStringSchema,
  PutResourcePolicyRequestSchema,
  PutResourcePolicyResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsgluePutresourcepolicyModel } from './model'

export const xAmzTargetAwsgluePutresourcepolicy = new Elysia()
  .model({
    ConditionCheckFailureException: ConditionCheckFailureExceptionSchema,
    EnableHybridValues: EnableHybridValuesSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    ExistCondition: ExistConditionSchema,
    GlueResourceArn: GlueResourceArnSchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PolicyJsonString: PolicyJsonStringSchema,
    PutResourcePolicyRequest: PutResourcePolicyRequestSchema,
    PutResourcePolicyResponse: PutResourcePolicyResponseSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.PutResourcePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsgluePutresourcepolicyModel.PutResourcePolicyHeaders,
    body: 'PutResourcePolicyRequest',
    response: {
      200: 'PutResourcePolicyResponse',
      480: 'EntityNotFoundException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
      483: 'InvalidInputException',
      484: 'ConditionCheckFailureException',
    },
    detail: {
      tags: [],
      description: 'Sets the Data Catalog resource policy for access control.',
      operationId: 'PutResourcePolicy',
    },
  })
