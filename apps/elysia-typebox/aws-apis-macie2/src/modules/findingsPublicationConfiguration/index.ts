import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  GetFindingsPublicationConfigurationResponseSchema,
  InternalServerExceptionSchema,
  PutFindingsPublicationConfigurationResponseSchema,
  ResourceNotFoundExceptionSchema,
  SecurityHubConfigurationSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  BooleanSchema,
} from '../../components/schemas'
import { FindingsPublicationConfigurationModel } from './model'

export const findingsPublicationConfiguration = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    GetFindingsPublicationConfigurationResponse: GetFindingsPublicationConfigurationResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    PutFindingsPublicationConfigurationResponse: PutFindingsPublicationConfigurationResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecurityHubConfiguration: SecurityHubConfigurationSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Boolean: BooleanSchema,
  })
  .get('/findings-publication-configuration', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: FindingsPublicationConfigurationModel.GetFindingsPublicationConfigurationHeaders,
    response: {
      200: 'GetFindingsPublicationConfigurationResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ServiceQuotaExceededException',
      483: 'AccessDeniedException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
      486: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the configuration settings for publishing findings to Security Hub.',
      operationId: 'GetFindingsPublicationConfiguration',
    },
  })
  .put('/findings-publication-configuration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: FindingsPublicationConfigurationModel.PutFindingsPublicationConfigurationHeaders,
    body: FindingsPublicationConfigurationModel.PutFindingsPublicationConfigurationBody,
    response: {
      200: 'PutFindingsPublicationConfigurationResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ServiceQuotaExceededException',
      483: 'AccessDeniedException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
      486: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Updates the configuration settings for publishing findings to Security Hub.',
      operationId: 'PutFindingsPublicationConfiguration',
    },
  })
