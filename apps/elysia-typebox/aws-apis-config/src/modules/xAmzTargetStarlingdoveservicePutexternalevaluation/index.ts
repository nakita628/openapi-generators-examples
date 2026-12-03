import { Elysia } from 'elysia'
import {
  BaseResourceIdSchema,
  ComplianceTypeSchema,
  ConfigRuleNameSchema,
  ExternalEvaluationSchema,
  InvalidParameterValueExceptionSchema,
  NoSuchConfigRuleExceptionSchema,
  OrderingTimestampSchema,
  PutExternalEvaluationRequestSchema,
  PutExternalEvaluationResponseSchema,
  StringWithCharLimit256Schema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveservicePutexternalevaluationModel } from './model'

export const xAmzTargetStarlingdoveservicePutexternalevaluation = new Elysia()
  .model({
    BaseResourceId: BaseResourceIdSchema,
    ComplianceType: ComplianceTypeSchema,
    ConfigRuleName: ConfigRuleNameSchema,
    ExternalEvaluation: ExternalEvaluationSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    NoSuchConfigRuleException: NoSuchConfigRuleExceptionSchema,
    OrderingTimestamp: OrderingTimestampSchema,
    PutExternalEvaluationRequest: PutExternalEvaluationRequestSchema,
    PutExternalEvaluationResponse: PutExternalEvaluationResponseSchema,
    StringWithCharLimit256: StringWithCharLimit256Schema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.PutExternalEvaluation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStarlingdoveservicePutexternalevaluationModel.PutExternalEvaluationHeaders,
    body: 'PutExternalEvaluationRequest',
    response: {
      200: 'PutExternalEvaluationResponse',
      480: 'NoSuchConfigRuleException',
      481: 'InvalidParameterValueException',
    },
    detail: {
      tags: [],
      description:
        'Add or updates the evaluations for process checks. This API checks if the rule is a process check when the name of the Config rule is provided.',
      operationId: 'PutExternalEvaluation',
    },
  })
