import { Elysia } from 'elysia'
import {
  BaseResourceIdSchema,
  BooleanSchema,
  ComplianceTypeSchema,
  EvaluationSchema,
  EvaluationsSchema,
  InvalidParameterValueExceptionSchema,
  InvalidResultTokenExceptionSchema,
  NoSuchConfigRuleExceptionSchema,
  OrderingTimestampSchema,
  PutEvaluationsRequestSchema,
  PutEvaluationsResponseSchema,
  StringSchema,
  StringWithCharLimit256Schema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveservicePutevaluationsModel } from './model'

export const xAmzTargetStarlingdoveservicePutevaluations = new Elysia()
  .model({
    BaseResourceId: BaseResourceIdSchema,
    Boolean: BooleanSchema,
    ComplianceType: ComplianceTypeSchema,
    Evaluation: EvaluationSchema,
    Evaluations: EvaluationsSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    InvalidResultTokenException: InvalidResultTokenExceptionSchema,
    NoSuchConfigRuleException: NoSuchConfigRuleExceptionSchema,
    OrderingTimestamp: OrderingTimestampSchema,
    PutEvaluationsRequest: PutEvaluationsRequestSchema,
    PutEvaluationsResponse: PutEvaluationsResponseSchema,
    String: StringSchema,
    StringWithCharLimit256: StringWithCharLimit256Schema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.PutEvaluations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStarlingdoveservicePutevaluationsModel.PutEvaluationsHeaders,
    body: 'PutEvaluationsRequest',
    response: {
      200: 'PutEvaluationsResponse',
      480: 'InvalidParameterValueException',
      481: 'InvalidResultTokenException',
      482: 'NoSuchConfigRuleException',
    },
    detail: {
      tags: [],
      description:
        'Used by an Lambda function to deliver evaluation results to Config. This action is required in every Lambda function that is invoked by an Config rule.',
      operationId: 'PutEvaluations',
    },
  })
