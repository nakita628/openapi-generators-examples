import { Elysia } from 'elysia'
import {
  DeleteDataQualityRulesetRequestSchema,
  DeleteDataQualityRulesetResponseSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeletedataqualityrulesetModel } from './model'

export const xAmzTargetAwsglueDeletedataqualityruleset = new Elysia()
  .model({
    DeleteDataQualityRulesetRequest: DeleteDataQualityRulesetRequestSchema,
    DeleteDataQualityRulesetResponse: DeleteDataQualityRulesetResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteDataQualityRuleset', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeletedataqualityrulesetModel.DeleteDataQualityRulesetHeaders,
    body: 'DeleteDataQualityRulesetRequest',
    response: {
      200: 'DeleteDataQualityRulesetResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Deletes a data quality ruleset.',
      operationId: 'DeleteDataQualityRuleset',
    },
  })
