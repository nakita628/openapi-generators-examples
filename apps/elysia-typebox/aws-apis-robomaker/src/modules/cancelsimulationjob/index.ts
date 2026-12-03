import { Elysia } from 'elysia'
import {
  CancelSimulationJobResponseSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { CancelsimulationjobModel } from './model'

export const cancelsimulationjob = new Elysia()
  .model({
    CancelSimulationJobResponse: CancelSimulationJobResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/cancelSimulationJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CancelsimulationjobModel.CancelSimulationJobHeaders,
    body: CancelsimulationjobModel.CancelSimulationJobBody,
    response: {
      200: 'CancelSimulationJobResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Cancels the specified simulation job.',
      operationId: 'CancelSimulationJob',
    },
  })
