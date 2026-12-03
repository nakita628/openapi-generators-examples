import { Elysia } from 'elysia'
import {
  BaseResourceIdSchema,
  ComplianceTypeSchema,
  DateSchema,
  EvaluationContextSchema,
  EvaluationContextIdentifierSchema,
  EvaluationModeSchema,
  EvaluationStatusSchema,
  GetResourceEvaluationSummaryRequestSchema,
  GetResourceEvaluationSummaryResponseSchema,
  ResourceConfigurationSchema,
  ResourceConfigurationSchemaTypeSchema,
  ResourceDetailsSchema,
  ResourceEvaluationIdSchema,
  ResourceEvaluationStatusSchema,
  ResourceNotFoundExceptionSchema,
  StringWithCharLimit1024Schema,
  StringWithCharLimit256Schema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceGetresourceevaluationsummaryModel } from './model'

export const xAmzTargetStarlingdoveserviceGetresourceevaluationsummary = new Elysia()
  .model({
    BaseResourceId: BaseResourceIdSchema,
    ComplianceType: ComplianceTypeSchema,
    Date: DateSchema,
    EvaluationContext: EvaluationContextSchema,
    EvaluationContextIdentifier: EvaluationContextIdentifierSchema,
    EvaluationMode: EvaluationModeSchema,
    EvaluationStatus: EvaluationStatusSchema,
    GetResourceEvaluationSummaryRequest: GetResourceEvaluationSummaryRequestSchema,
    GetResourceEvaluationSummaryResponse: GetResourceEvaluationSummaryResponseSchema,
    ResourceConfiguration: ResourceConfigurationSchema,
    ResourceConfigurationSchemaType: ResourceConfigurationSchemaTypeSchema,
    ResourceDetails: ResourceDetailsSchema,
    ResourceEvaluationId: ResourceEvaluationIdSchema,
    ResourceEvaluationStatus: ResourceEvaluationStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StringWithCharLimit1024: StringWithCharLimit1024Schema,
    StringWithCharLimit256: StringWithCharLimit256Schema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.GetResourceEvaluationSummary',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveserviceGetresourceevaluationsummaryModel.GetResourceEvaluationSummaryHeaders,
      body: 'GetResourceEvaluationSummaryRequest',
      response: { 200: 'GetResourceEvaluationSummaryResponse', 480: 'ResourceNotFoundException' },
      detail: {
        tags: [],
        description:
          '<p>Returns a summary of resource evaluation for the specified resource evaluation ID from the proactive rules that were run. The results indicate which evaluation context was used to evaluate the rules, which resource details were evaluated, the evaluation mode that was run, and whether the resource details comply with the configuration of the proactive rules. </p> <note> <p>To see additional information about the evaluation result, such as which rule flagged a resource as NON_COMPLIANT, use the <a href="https://docs.aws.amazon.com/config/latest/APIReference/API_GetComplianceDetailsByResource.html">GetComplianceDetailsByResource</a> API. For more information, see the <a href="https://docs.aws.amazon.com/config/latest/APIReference/API_GetResourceEvaluationSummary.html#API_GetResourceEvaluationSummary_Examples">Examples</a> section.</p> </note>',
        operationId: 'GetResourceEvaluationSummary',
      },
    },
  )
