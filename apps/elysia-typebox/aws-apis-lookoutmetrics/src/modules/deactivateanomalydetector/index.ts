import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeactivateAnomalyDetectorResponseSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DeactivateanomalydetectorModel } from './model'

export const deactivateanomalydetector = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeactivateAnomalyDetectorResponse: DeactivateAnomalyDetectorResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/DeactivateAnomalyDetector', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeactivateanomalydetectorModel.DeactivateAnomalyDetectorHeaders,
    body: DeactivateanomalydetectorModel.DeactivateAnomalyDetectorBody,
    response: {
      200: 'DeactivateAnomalyDetectorResponse',
      480: 'ValidationException',
      481: 'ConflictException',
      482: 'ResourceNotFoundException',
      483: 'AccessDeniedException',
      484: 'TooManyRequestsException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Deactivates an anomaly detector.',
      operationId: 'DeactivateAnomalyDetector',
    },
  })
