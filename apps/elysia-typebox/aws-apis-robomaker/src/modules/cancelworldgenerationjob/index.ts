import { Elysia } from 'elysia'
import {
  CancelWorldGenerationJobResponseSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { CancelworldgenerationjobModel } from './model'

export const cancelworldgenerationjob = new Elysia()
  .model({
    CancelWorldGenerationJobResponse: CancelWorldGenerationJobResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/cancelWorldGenerationJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CancelworldgenerationjobModel.CancelWorldGenerationJobHeaders,
    body: CancelworldgenerationjobModel.CancelWorldGenerationJobBody,
    response: {
      200: 'CancelWorldGenerationJobResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Cancels the specified world generator job.',
      operationId: 'CancelWorldGenerationJob',
    },
  })
