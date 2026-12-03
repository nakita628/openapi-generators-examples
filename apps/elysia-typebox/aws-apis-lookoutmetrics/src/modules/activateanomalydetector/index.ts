import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ActivateAnomalyDetectorResponseSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ActivateanomalydetectorModel } from './model'

export const activateanomalydetector = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ActivateAnomalyDetectorResponse: ActivateAnomalyDetectorResponseSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/ActivateAnomalyDetector', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ActivateanomalydetectorModel.ActivateAnomalyDetectorHeaders,
    body: ActivateanomalydetectorModel.ActivateAnomalyDetectorBody,
    response: {
      200: 'ActivateAnomalyDetectorResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'TooManyRequestsException',
      484: 'InternalServerException',
      485: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Activates an anomaly detector.',
      operationId: 'ActivateAnomalyDetector',
    },
  })
