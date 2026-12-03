import { Elysia } from 'elysia'
import {
  BaseResourceIdSchema,
  ComplianceTypeSchema,
  ComplianceTypesSchema,
  ConfigRuleNameSchema,
  DateSchema,
  EvaluationModeSchema,
  EvaluationResultSchema,
  EvaluationResultIdentifierSchema,
  EvaluationResultQualifierSchema,
  EvaluationResultsSchema,
  GetComplianceDetailsByResourceRequestSchema,
  GetComplianceDetailsByResourceResponseSchema,
  InvalidParameterValueExceptionSchema,
  ResourceEvaluationIdSchema,
  StringSchema,
  StringWithCharLimit256Schema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceGetcompliancedetailsbyresourceModel } from './model'

export const xAmzTargetStarlingdoveserviceGetcompliancedetailsbyresource = new Elysia()
  .model({
    BaseResourceId: BaseResourceIdSchema,
    ComplianceType: ComplianceTypeSchema,
    ComplianceTypes: ComplianceTypesSchema,
    ConfigRuleName: ConfigRuleNameSchema,
    Date: DateSchema,
    EvaluationMode: EvaluationModeSchema,
    EvaluationResult: EvaluationResultSchema,
    EvaluationResultIdentifier: EvaluationResultIdentifierSchema,
    EvaluationResultQualifier: EvaluationResultQualifierSchema,
    EvaluationResults: EvaluationResultsSchema,
    GetComplianceDetailsByResourceRequest: GetComplianceDetailsByResourceRequestSchema,
    GetComplianceDetailsByResourceResponse: GetComplianceDetailsByResourceResponseSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ResourceEvaluationId: ResourceEvaluationIdSchema,
    String: StringSchema,
    StringWithCharLimit256: StringWithCharLimit256Schema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.GetComplianceDetailsByResource',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceGetcompliancedetailsbyresourceModel.GetComplianceDetailsByResourceQuery,
      headers:
        XAmzTargetStarlingdoveserviceGetcompliancedetailsbyresourceModel.GetComplianceDetailsByResourceHeaders,
      body: 'GetComplianceDetailsByResourceRequest',
      response: {
        200: 'GetComplianceDetailsByResourceResponse',
        480: 'InvalidParameterValueException',
      },
      detail: {
        tags: [],
        description:
          'Returns the evaluation results for the specified Amazon Web Services resource. The results indicate which Config rules were used to evaluate the resource, when each rule was last invoked, and whether the resource complies with each rule.',
        operationId: 'GetComplianceDetailsByResource',
      },
    },
  )
