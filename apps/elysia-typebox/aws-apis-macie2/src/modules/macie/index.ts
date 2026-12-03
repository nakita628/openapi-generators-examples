import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DisableMacieResponseSchema,
  EnableMacieResponseSchema,
  FindingPublishingFrequencySchema,
  GetMacieSessionResponseSchema,
  InternalServerExceptionSchema,
  MacieStatusSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateMacieSessionResponseSchema,
  UpdateMemberSessionResponseSchema,
  ValidationExceptionSchema,
  StringSchema,
  TimestampIso8601Schema,
} from '../../components/schemas'
import { MacieModel } from './model'

export const macie = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DisableMacieResponse: DisableMacieResponseSchema,
    EnableMacieResponse: EnableMacieResponseSchema,
    FindingPublishingFrequency: FindingPublishingFrequencySchema,
    GetMacieSessionResponse: GetMacieSessionResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    MacieStatus: MacieStatusSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateMacieSessionResponse: UpdateMacieSessionResponseSchema,
    UpdateMemberSessionResponse: UpdateMemberSessionResponseSchema,
    ValidationException: ValidationExceptionSchema,
    String: StringSchema,
    TimestampIso8601: TimestampIso8601Schema,
  })
  .get('/macie', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: MacieModel.GetMacieSessionHeaders,
    response: {
      200: 'GetMacieSessionResponse',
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
      description: 'Retrieves the status and configuration settings for an Amazon Macie account.',
      operationId: 'GetMacieSession',
    },
  })
  .post('/macie', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MacieModel.EnableMacieHeaders,
    body: MacieModel.EnableMacieBody,
    response: {
      200: 'EnableMacieResponse',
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
        'Enables Amazon Macie and specifies the configuration settings for a Macie account.',
      operationId: 'EnableMacie',
    },
  })
  .delete('/macie', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: MacieModel.DisableMacieHeaders,
    response: {
      200: 'DisableMacieResponse',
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
        'Disables Amazon Macie and deletes all settings and resources for a Macie account.',
      operationId: 'DisableMacie',
    },
  })
  .patch('/macie', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MacieModel.UpdateMacieSessionHeaders,
    body: MacieModel.UpdateMacieSessionBody,
    response: {
      200: 'UpdateMacieSessionResponse',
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
        'Suspends or re-enables Amazon Macie, or updates the configuration settings for a Macie account.',
      operationId: 'UpdateMacieSession',
    },
  })
  .patch('/macie/members/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: MacieModel.UpdateMemberSessionParams,
    headers: MacieModel.UpdateMemberSessionHeaders,
    body: MacieModel.UpdateMemberSessionBody,
    response: {
      200: 'UpdateMemberSessionResponse',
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
        'Enables an Amazon Macie administrator to suspend or re-enable Macie for a member account.',
      operationId: 'UpdateMemberSession',
    },
  })
