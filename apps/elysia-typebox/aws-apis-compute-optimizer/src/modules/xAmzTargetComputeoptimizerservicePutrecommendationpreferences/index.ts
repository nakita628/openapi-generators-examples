import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EnhancedInfrastructureMetricsSchema,
  ExternalMetricsPreferenceSchema,
  ExternalMetricsSourceSchema,
  InferredWorkloadTypesPreferenceSchema,
  InternalServerExceptionSchema,
  InvalidParameterValueExceptionSchema,
  MissingAuthenticationTokenSchema,
  OptInRequiredExceptionSchema,
  PutRecommendationPreferencesRequestSchema,
  PutRecommendationPreferencesResponseSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTypeSchema,
  ScopeSchema,
  ScopeNameSchema,
  ScopeValueSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComputeoptimizerservicePutrecommendationpreferencesModel } from './model'

export const xAmzTargetComputeoptimizerservicePutrecommendationpreferences = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EnhancedInfrastructureMetrics: EnhancedInfrastructureMetricsSchema,
    ExternalMetricsPreference: ExternalMetricsPreferenceSchema,
    ExternalMetricsSource: ExternalMetricsSourceSchema,
    InferredWorkloadTypesPreference: InferredWorkloadTypesPreferenceSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    MissingAuthenticationToken: MissingAuthenticationTokenSchema,
    OptInRequiredException: OptInRequiredExceptionSchema,
    PutRecommendationPreferencesRequest: PutRecommendationPreferencesRequestSchema,
    PutRecommendationPreferencesResponse: PutRecommendationPreferencesResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceType: ResourceTypeSchema,
    Scope: ScopeSchema,
    ScopeName: ScopeNameSchema,
    ScopeValue: ScopeValueSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComputeoptimizerservicePutrecommendationpreferencesModel.PutRecommendationPreferencesHeaders,
      body: 'PutRecommendationPreferencesRequest',
      response: {
        200: 'PutRecommendationPreferencesResponse',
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
          '<p>Creates a new recommendation preference or updates an existing recommendation preference, such as enhanced infrastructure metrics.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        operationId: 'PutRecommendationPreferences',
      },
    },
  )
