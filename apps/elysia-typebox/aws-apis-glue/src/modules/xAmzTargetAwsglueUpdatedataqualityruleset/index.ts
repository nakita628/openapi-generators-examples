import { Elysia } from 'elysia'
import {
  AlreadyExistsExceptionSchema,
  DataQualityRulesetStringSchema,
  DescriptionStringSchema,
  EntityNotFoundExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  ResourceNumberLimitExceededExceptionSchema,
  UpdateDataQualityRulesetRequestSchema,
  UpdateDataQualityRulesetResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueUpdatedataqualityrulesetModel } from './model'

export const xAmzTargetAwsglueUpdatedataqualityruleset = new Elysia()
  .model({
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    DataQualityRulesetString: DataQualityRulesetStringSchema,
    DescriptionString: DescriptionStringSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    ResourceNumberLimitExceededException: ResourceNumberLimitExceededExceptionSchema,
    UpdateDataQualityRulesetRequest: UpdateDataQualityRulesetRequestSchema,
    UpdateDataQualityRulesetResponse: UpdateDataQualityRulesetResponseSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.UpdateDataQualityRuleset', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueUpdatedataqualityrulesetModel.UpdateDataQualityRulesetHeaders,
    body: 'UpdateDataQualityRulesetRequest',
    response: {
      200: 'UpdateDataQualityRulesetResponse',
      480: 'EntityNotFoundException',
      481: 'AlreadyExistsException',
      482: 'IdempotentParameterMismatchException',
      483: 'InvalidInputException',
      484: 'OperationTimeoutException',
      485: 'InternalServiceException',
      486: 'ResourceNumberLimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Updates the specified data quality ruleset.',
      operationId: 'UpdateDataQualityRuleset',
    },
  })
