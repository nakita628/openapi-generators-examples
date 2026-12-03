import { Elysia } from 'elysia'
import {
  DeleteSimulationApplicationResponseSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { DeletesimulationapplicationModel } from './model'

export const deletesimulationapplication = new Elysia()
  .model({
    DeleteSimulationApplicationResponse: DeleteSimulationApplicationResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/deleteSimulationApplication', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeletesimulationapplicationModel.DeleteSimulationApplicationHeaders,
    body: DeletesimulationapplicationModel.DeleteSimulationApplicationBody,
    response: {
      200: 'DeleteSimulationApplicationResponse',
      480: 'InvalidParameterException',
      481: 'ThrottlingException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Deletes a simulation application.',
      operationId: 'DeleteSimulationApplication',
    },
  })
