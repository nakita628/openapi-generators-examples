import { Elysia } from 'elysia'
import {
  DeleteFleetResponseSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { DeletefleetModel } from './model'

export const deletefleet = new Elysia()
  .model({
    DeleteFleetResponse: DeleteFleetResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/deleteFleet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeletefleetModel.DeleteFleetHeaders,
    body: DeletefleetModel.DeleteFleetBody,
    response: {
      200: 'DeleteFleetResponse',
      480: 'InvalidParameterException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a fleet.</p> <important> <p>This API will no longer be supported as of May 2, 2022. Use it to remove resources that were created for Deployment Service.</p> </important>',
      operationId: 'DeleteFleet',
    },
  })
