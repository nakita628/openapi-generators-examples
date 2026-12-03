import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteAnomalyDetectorResponseSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DeleteanomalydetectorModel } from './model'

export const deleteanomalydetector = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteAnomalyDetectorResponse: DeleteAnomalyDetectorResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/DeleteAnomalyDetector', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeleteanomalydetectorModel.DeleteAnomalyDetectorHeaders,
    body: DeleteanomalydetectorModel.DeleteAnomalyDetectorBody,
    response: {
      200: 'DeleteAnomalyDetectorResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'ConflictException',
      483: 'TooManyRequestsException',
      484: 'AccessDeniedException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a detector. Deleting an anomaly detector will delete all of its corresponding resources including any configured datasets and alerts.',
      operationId: 'DeleteAnomalyDetector',
    },
  })
