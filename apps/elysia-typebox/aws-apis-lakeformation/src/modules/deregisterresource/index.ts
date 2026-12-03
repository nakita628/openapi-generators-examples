import { Elysia } from 'elysia'
import {
  DeregisterResourceResponseSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { DeregisterresourceModel } from './model'

export const deregisterresource = new Elysia()
  .model({
    DeregisterResourceResponse: DeregisterResourceResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/DeregisterResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeregisterresourceModel.DeregisterResourceHeaders,
    body: DeregisterresourceModel.DeregisterResourceBody,
    response: {
      200: 'DeregisterResourceResponse',
      480: 'InvalidInputException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
      483: 'EntityNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deregisters the resource as managed by the Data Catalog.</p> <p>When you deregister a path, Lake Formation removes the path from the inline policy attached to your service-linked role.</p>',
      operationId: 'DeregisterResource',
    },
  })
