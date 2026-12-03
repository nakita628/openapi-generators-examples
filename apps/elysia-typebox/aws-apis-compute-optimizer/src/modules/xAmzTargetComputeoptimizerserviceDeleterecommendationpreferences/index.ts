import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteRecommendationPreferencesRequestSchema,
  DeleteRecommendationPreferencesResponseSchema,
  InternalServerExceptionSchema,
  InvalidParameterValueExceptionSchema,
  MissingAuthenticationTokenSchema,
  OptInRequiredExceptionSchema,
  RecommendationPreferenceNameSchema,
  RecommendationPreferenceNamesSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTypeSchema,
  ScopeSchema,
  ScopeNameSchema,
  ScopeValueSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComputeoptimizerserviceDeleterecommendationpreferencesModel } from './model'

export const xAmzTargetComputeoptimizerserviceDeleterecommendationpreferences = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteRecommendationPreferencesRequest: DeleteRecommendationPreferencesRequestSchema,
    DeleteRecommendationPreferencesResponse: DeleteRecommendationPreferencesResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    MissingAuthenticationToken: MissingAuthenticationTokenSchema,
    OptInRequiredException: OptInRequiredExceptionSchema,
    RecommendationPreferenceName: RecommendationPreferenceNameSchema,
    RecommendationPreferenceNames: RecommendationPreferenceNamesSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceType: ResourceTypeSchema,
    Scope: ScopeSchema,
    ScopeName: ScopeNameSchema,
    ScopeValue: ScopeValueSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComputeoptimizerserviceDeleterecommendationpreferencesModel.DeleteRecommendationPreferencesHeaders,
      body: 'DeleteRecommendationPreferencesRequest',
      response: {
        200: 'DeleteRecommendationPreferencesResponse',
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
          '<p>Deletes a recommendation preference, such as enhanced infrastructure metrics.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
        operationId: 'DeleteRecommendationPreferences',
      },
    },
  )
