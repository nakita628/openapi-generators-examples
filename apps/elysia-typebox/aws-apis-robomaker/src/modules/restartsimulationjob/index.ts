import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RestartSimulationJobResponseSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { RestartsimulationjobModel } from './model'

export const restartsimulationjob = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RestartSimulationJobResponse: RestartSimulationJobResponseSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/restartSimulationJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RestartsimulationjobModel.RestartSimulationJobHeaders,
    body: RestartsimulationjobModel.RestartSimulationJobBody,
    response: {
      200: 'RestartSimulationJobResponse',
      480: 'ResourceNotFoundException',
      481: 'ThrottlingException',
      482: 'LimitExceededException',
      483: 'InvalidParameterException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Restarts a running simulation job.',
      operationId: 'RestartSimulationJob',
    },
  })
