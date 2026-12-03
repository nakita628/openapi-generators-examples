import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EnhancedInfrastructureMetricsSchema,
  ExternalMetricsPreferenceSchema,
  ExternalMetricsSourceSchema,
  GetRecommendationPreferencesRequestSchema,
  GetRecommendationPreferencesResponseSchema,
  InferredWorkloadTypesPreferenceSchema,
  InternalServerExceptionSchema,
  InvalidParameterValueExceptionSchema,
  MaxResultsSchema,
  MissingAuthenticationTokenSchema,
  NextTokenSchema,
  OptInRequiredExceptionSchema,
  RecommendationPreferencesDetailSchema,
  RecommendationPreferencesDetailsSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTypeSchema,
  ScopeSchema,
  ScopeNameSchema,
  ScopeValueSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComputeoptimizerserviceGetrecommendationpreferencesModel } from './model'

export const xAmzTargetComputeoptimizerserviceGetrecommendationpreferences = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EnhancedInfrastructureMetrics: EnhancedInfrastructureMetricsSchema,
    ExternalMetricsPreference: ExternalMetricsPreferenceSchema,
    ExternalMetricsSource: ExternalMetricsSourceSchema,
    GetRecommendationPreferencesRequest: GetRecommendationPreferencesRequestSchema,
    GetRecommendationPreferencesResponse: GetRecommendationPreferencesResponseSchema,
    InferredWorkloadTypesPreference: InferredWorkloadTypesPreferenceSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    MaxResults: MaxResultsSchema,
    MissingAuthenticationToken: MissingAuthenticationTokenSchema,
    NextToken: NextTokenSchema,
    OptInRequiredException: OptInRequiredExceptionSchema,
    RecommendationPreferencesDetail: RecommendationPreferencesDetailSchema,
    RecommendationPreferencesDetails: RecommendationPreferencesDetailsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceType: ResourceTypeSchema,
    Scope: ScopeSchema,
    ScopeName: ScopeNameSchema,
    ScopeValue: ScopeValueSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetComputeoptimizerserviceGetrecommendationpreferencesModel.GetRecommendationPreferencesQuery,
      headers:
        XAmzTargetComputeoptimizerserviceGetrecommendationpreferencesModel.GetRecommendationPreferencesHeaders,
      body: 'GetRecommendationPreferencesRequest',
      response: {
        200: 'GetRecommendationPreferencesResponse',
        480: 'OptInRequiredException',
        481: 'InternalServerException',
        482: 'ServiceUnavailableException',
        483: 'AccessDeniedException',
        484: 'InvalidParameterValueException',
        485: 'ResourceNotFoundException',
        486: 'MissingAuthenticationToken',
        487: 'ThrottlingException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns existing recommendation preferences, such as enhanced infrastructure metrics.</p> <p>Use the <code>scope</code> parameter to specify which preferences to return. You can specify to return preferences for an organization, a specific account ID, or a specific EC2 instance or Auto Scaling group Amazon Resource Name (ARN).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        operationId: 'GetRecommendationPreferences',
      },
    },
  )
