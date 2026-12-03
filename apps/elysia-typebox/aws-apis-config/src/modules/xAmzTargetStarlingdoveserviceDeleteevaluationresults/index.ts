import { Elysia } from 'elysia'
import {
  DeleteEvaluationResultsRequestSchema,
  DeleteEvaluationResultsResponseSchema,
  NoSuchConfigRuleExceptionSchema,
  ResourceInUseExceptionSchema,
  StringWithCharLimit64Schema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDeleteevaluationresultsModel } from './model'

export const xAmzTargetStarlingdoveserviceDeleteevaluationresults = new Elysia()
  .model({
    DeleteEvaluationResultsRequest: DeleteEvaluationResultsRequestSchema,
    DeleteEvaluationResultsResponse: DeleteEvaluationResultsResponseSchema,
    NoSuchConfigRuleException: NoSuchConfigRuleExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    StringWithCharLimit64: StringWithCharLimit64Schema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.DeleteEvaluationResults', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetStarlingdoveserviceDeleteevaluationresultsModel.DeleteEvaluationResultsHeaders,
    body: 'DeleteEvaluationResultsRequest',
    response: {
      200: 'DeleteEvaluationResultsResponse',
      480: 'NoSuchConfigRuleException',
      481: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the evaluation results for the specified Config rule. You can specify one Config rule per request. After you delete the evaluation results, you can call the <a>StartConfigRulesEvaluation</a> API to start evaluating your Amazon Web Services resources against the rule.',
      operationId: 'DeleteEvaluationResults',
    },
  })
