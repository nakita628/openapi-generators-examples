import { Elysia } from 'elysia'
import {
  CancelDataQualityRulesetEvaluationRunRequestSchema,
  CancelDataQualityRulesetEvaluationRunResponseSchema,
  EntityNotFoundExceptionSchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueCanceldataqualityrulesetevaluationrunModel } from './model'

export const xAmzTargetAwsglueCanceldataqualityrulesetevaluationrun = new Elysia()
  .model({
    CancelDataQualityRulesetEvaluationRunRequest:
      CancelDataQualityRulesetEvaluationRunRequestSchema,
    CancelDataQualityRulesetEvaluationRunResponse:
      CancelDataQualityRulesetEvaluationRunResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.CancelDataQualityRulesetEvaluationRun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsglueCanceldataqualityrulesetevaluationrunModel.CancelDataQualityRulesetEvaluationRunHeaders,
    body: 'CancelDataQualityRulesetEvaluationRunRequest',
    response: {
      200: 'CancelDataQualityRulesetEvaluationRunResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description: 'Cancels a run where a ruleset is being evaluated against a data source.',
      operationId: 'CancelDataQualityRulesetEvaluationRun',
    },
  })
