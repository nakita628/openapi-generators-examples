import { Elysia } from 'elysia'
import {
  CancelSimulationJobBatchResponseSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { CancelsimulationjobbatchModel } from './model'

export const cancelsimulationjobbatch = new Elysia()
  .model({
    CancelSimulationJobBatchResponse: CancelSimulationJobBatchResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/cancelSimulationJobBatch', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CancelsimulationjobbatchModel.CancelSimulationJobBatchHeaders,
    body: CancelsimulationjobbatchModel.CancelSimulationJobBatchBody,
    response: {
      200: 'CancelSimulationJobBatchResponse',
      480: 'ResourceNotFoundException',
      481: 'InvalidParameterException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Cancels a simulation job batch. When you cancel a simulation job batch, you are also cancelling all of the active simulation jobs created as part of the batch. ',
      operationId: 'CancelSimulationJobBatch',
    },
  })
