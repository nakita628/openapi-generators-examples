import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  FrequencySchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UpdateAnomalyDetectorResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { UpdateanomalydetectorModel } from './model'

export const updateanomalydetector = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    Frequency: FrequencySchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UpdateAnomalyDetectorResponse: UpdateAnomalyDetectorResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/UpdateAnomalyDetector', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdateanomalydetectorModel.UpdateAnomalyDetectorHeaders,
    body: UpdateanomalydetectorModel.UpdateAnomalyDetectorBody,
    response: {
      200: 'UpdateAnomalyDetectorResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'AccessDeniedException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        "Updates a detector. After activation, you can only change a detector's ingestion delay and description.",
      operationId: 'UpdateAnomalyDetector',
    },
  })
