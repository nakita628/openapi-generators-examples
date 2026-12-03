import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  ConflictExceptionSchema,
  CreateAnomalyDetectorResponseSchema,
  FrequencySchema,
  InternalServerExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  TagValueSchema,
  TooManyRequestsExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { CreateanomalydetectorModel } from './model'

export const createanomalydetector = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    ConflictException: ConflictExceptionSchema,
    CreateAnomalyDetectorResponse: CreateAnomalyDetectorResponseSchema,
    Frequency: FrequencySchema,
    InternalServerException: InternalServerExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    TagValue: TagValueSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/CreateAnomalyDetector', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreateanomalydetectorModel.CreateAnomalyDetectorHeaders,
    body: CreateanomalydetectorModel.CreateAnomalyDetectorBody,
    response: {
      200: 'CreateAnomalyDetectorResponse',
      480: 'ConflictException',
      481: 'ValidationException',
      482: 'ServiceQuotaExceededException',
      483: 'ConflictException',
      484: 'AccessDeniedException',
      485: 'TooManyRequestsException',
      486: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Creates an anomaly detector.',
      operationId: 'CreateAnomalyDetector',
    },
  })
