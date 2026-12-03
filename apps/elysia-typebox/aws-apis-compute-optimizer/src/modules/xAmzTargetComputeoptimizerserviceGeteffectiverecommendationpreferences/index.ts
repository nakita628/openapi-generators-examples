import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EnhancedInfrastructureMetricsSchema,
  ExternalMetricsPreferenceSchema,
  ExternalMetricsSourceSchema,
  GetEffectiveRecommendationPreferencesRequestSchema,
  GetEffectiveRecommendationPreferencesResponseSchema,
  InternalServerExceptionSchema,
  InvalidParameterValueExceptionSchema,
  MissingAuthenticationTokenSchema,
  OptInRequiredExceptionSchema,
  ResourceArnSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComputeoptimizerserviceGeteffectiverecommendationpreferencesModel } from './model'

export const xAmzTargetComputeoptimizerserviceGeteffectiverecommendationpreferences = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EnhancedInfrastructureMetrics: EnhancedInfrastructureMetricsSchema,
    ExternalMetricsPreference: ExternalMetricsPreferenceSchema,
    ExternalMetricsSource: ExternalMetricsSourceSchema,
    GetEffectiveRecommendationPreferencesRequest:
      GetEffectiveRecommendationPreferencesRequestSchema,
    GetEffectiveRecommendationPreferencesResponse:
      GetEffectiveRecommendationPreferencesResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    MissingAuthenticationToken: MissingAuthenticationTokenSchema,
    OptInRequiredException: OptInRequiredExceptionSchema,
    ResourceArn: ResourceArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComputeoptimizerserviceGeteffectiverecommendationpreferencesModel.GetEffectiveRecommendationPreferencesHeaders,
      body: 'GetEffectiveRecommendationPreferencesRequest',
      response: {
        200: 'GetEffectiveRecommendationPreferencesResponse',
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
          '<p>Returns the recommendation preferences that are in effect for a given resource, such as enhanced infrastructure metrics. Considers all applicable preferences that you might have set at the resource, account, and organization level.</p> <p>When you create a recommendation preference, you can set its status to <code>Active</code> or <code>Inactive</code>. Use this action to view the recommendation preferences that are in effect, or <code>Active</code>.</p>',
        operationId: 'GetEffectiveRecommendationPreferences',
      },
    },
  )
