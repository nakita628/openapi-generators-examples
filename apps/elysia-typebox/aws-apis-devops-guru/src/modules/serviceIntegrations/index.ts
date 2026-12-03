import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DescribeServiceIntegrationResponseSchema,
  InternalServerExceptionSchema,
  LogsAnomalyDetectionIntegrationSchema,
  LogsAnomalyDetectionIntegrationConfigSchema,
  OpsCenterIntegrationSchema,
  OpsCenterIntegrationConfigSchema,
  OptInStatusSchema,
  ResourceNotFoundExceptionSchema,
  ServiceIntegrationConfigSchema,
  ThrottlingExceptionSchema,
  UpdateServiceIntegrationResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ServiceIntegrationsModel } from './model'

export const serviceIntegrations = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DescribeServiceIntegrationResponse: DescribeServiceIntegrationResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    LogsAnomalyDetectionIntegration: LogsAnomalyDetectionIntegrationSchema,
    LogsAnomalyDetectionIntegrationConfig: LogsAnomalyDetectionIntegrationConfigSchema,
    OpsCenterIntegration: OpsCenterIntegrationSchema,
    OpsCenterIntegrationConfig: OpsCenterIntegrationConfigSchema,
    OptInStatus: OptInStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceIntegrationConfig: ServiceIntegrationConfigSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateServiceIntegrationResponse: UpdateServiceIntegrationResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/service-integrations', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ServiceIntegrationsModel.DescribeServiceIntegrationHeaders,
    response: {
      200: 'DescribeServiceIntegrationResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        ' Returns the integration status of services that are integrated with DevOps Guru. The one service that can be integrated with DevOps Guru is Amazon Web Services Systems Manager, which can be used to create an OpsItem for each generated insight. ',
      operationId: 'DescribeServiceIntegration',
    },
  })
  .put('/service-integrations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ServiceIntegrationsModel.UpdateServiceIntegrationHeaders,
    body: ServiceIntegrationsModel.UpdateServiceIntegrationBody,
    response: {
      200: 'UpdateServiceIntegrationResponse',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        ' Enables or disables integration with a service that can be integrated with DevOps Guru. The one service that can be integrated with DevOps Guru is Amazon Web Services Systems Manager, which can be used to create an OpsItem for each generated insight. ',
      operationId: 'UpdateServiceIntegration',
    },
  })
