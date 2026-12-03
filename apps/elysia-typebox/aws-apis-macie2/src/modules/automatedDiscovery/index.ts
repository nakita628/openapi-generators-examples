import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AutomatedDiscoveryStatusSchema,
  ClassificationScopeIdSchema,
  GetAutomatedDiscoveryConfigurationResponseSchema,
  InternalServerExceptionSchema,
  SensitivityInspectionTemplateIdSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UpdateAutomatedDiscoveryConfigurationResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { AutomatedDiscoveryModel } from './model'

export const automatedDiscovery = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AutomatedDiscoveryStatus: AutomatedDiscoveryStatusSchema,
    ClassificationScopeId: ClassificationScopeIdSchema,
    GetAutomatedDiscoveryConfigurationResponse: GetAutomatedDiscoveryConfigurationResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    SensitivityInspectionTemplateId: SensitivityInspectionTemplateIdSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    UpdateAutomatedDiscoveryConfigurationResponse:
      UpdateAutomatedDiscoveryConfigurationResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/automated-discovery/configuration', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AutomatedDiscoveryModel.GetAutomatedDiscoveryConfigurationHeaders,
    response: {
      200: 'GetAutomatedDiscoveryConfigurationResponse',
      480: 'ThrottlingException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the configuration settings and status of automated sensitive data discovery for an account.',
      operationId: 'GetAutomatedDiscoveryConfiguration',
    },
  })
  .put('/automated-discovery/configuration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AutomatedDiscoveryModel.UpdateAutomatedDiscoveryConfigurationHeaders,
    body: AutomatedDiscoveryModel.UpdateAutomatedDiscoveryConfigurationBody,
    response: {
      200: 'UpdateAutomatedDiscoveryConfigurationResponse',
      480: 'ThrottlingException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Enables or disables automated sensitive data discovery for an account.',
      operationId: 'UpdateAutomatedDiscoveryConfiguration',
    },
  })
