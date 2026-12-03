import { Elysia } from 'elysia'
import {
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  UpdateResourceResponseSchema,
} from '../../components/schemas'
import { UpdateresourceModel } from './model'

export const updateresource = new Elysia()
  .model({
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    UpdateResourceResponse: UpdateResourceResponseSchema,
  })
  .post('/UpdateResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdateresourceModel.UpdateResourceHeaders,
    body: UpdateresourceModel.UpdateResourceBody,
    response: {
      200: 'UpdateResourceResponse',
      480: 'InvalidInputException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
      483: 'EntityNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Updates the data access role used for vending access to the given (registered) resource in Lake Formation. ',
      operationId: 'UpdateResource',
    },
  })
