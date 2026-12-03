import { Elysia } from 'elysia'
import {
  DeleteFleetResponseSchema,
  InternalServerErrorExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TooManyRequestsExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { DeletefleetModel } from './model'

export const deletefleet = new Elysia()
  .model({
    DeleteFleetResponse: DeleteFleetResponseSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/deleteFleet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeletefleetModel.DeleteFleetHeaders,
    body: DeletefleetModel.DeleteFleetBody,
    response: {
      200: 'DeleteFleetResponse',
      480: 'UnauthorizedException',
      481: 'InternalServerErrorException',
      482: 'InvalidRequestException',
      483: 'ResourceNotFoundException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a fleet. Prevents users from accessing previously associated websites. ',
      operationId: 'DeleteFleet',
    },
  })
