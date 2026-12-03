import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ClassificationExportConfigurationSchema,
  ConflictExceptionSchema,
  GetClassificationExportConfigurationResponseSchema,
  InternalServerExceptionSchema,
  PutClassificationExportConfigurationResponseSchema,
  ResourceNotFoundExceptionSchema,
  S3DestinationSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { ClassificationExportConfigurationModel } from './model'

export const classificationExportConfiguration = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ClassificationExportConfiguration: ClassificationExportConfigurationSchema,
    ConflictException: ConflictExceptionSchema,
    GetClassificationExportConfigurationResponse:
      GetClassificationExportConfigurationResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    PutClassificationExportConfigurationResponse:
      PutClassificationExportConfigurationResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Destination: S3DestinationSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    String: StringSchema,
  })
  .get('/classification-export-configuration', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ClassificationExportConfigurationModel.GetClassificationExportConfigurationHeaders,
    response: {
      200: 'GetClassificationExportConfigurationResponse',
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
      description: 'Retrieves the configuration settings for storing data classification results.',
      operationId: 'GetClassificationExportConfiguration',
    },
  })
  .put('/classification-export-configuration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ClassificationExportConfigurationModel.PutClassificationExportConfigurationHeaders,
    body: ClassificationExportConfigurationModel.PutClassificationExportConfigurationBody,
    response: {
      200: 'PutClassificationExportConfigurationResponse',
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
      description:
        'Creates or updates the configuration settings for storing data classification results.',
      operationId: 'PutClassificationExportConfiguration',
    },
  })
