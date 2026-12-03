import { Elysia } from 'elysia'
import {
  HttpStatusSchema,
  InvalidRequestContentExceptionSchema,
  InvalidRuntimeExceptionSchema,
  InvokeAsyncResponseSchema,
  ResourceConflictExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceExceptionSchema,
} from '../../components/schemas'
import { _20141113Model } from './model'

export const _20141113 = new Elysia()
  .model({
    HttpStatus: HttpStatusSchema,
    InvalidRequestContentException: InvalidRequestContentExceptionSchema,
    InvalidRuntimeException: InvalidRuntimeExceptionSchema,
    InvokeAsyncResponse: InvokeAsyncResponseSchema,
    ResourceConflictException: ResourceConflictExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
  })
  .post('/2014-11-13/functions/:FunctionName/invoke-async', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: _20141113Model.InvokeAsyncParams,
    headers: _20141113Model.InvokeAsyncHeaders,
    body: _20141113Model.InvokeAsyncBody,
    response: {
      202: 'InvokeAsyncResponse',
      480: 'ServiceException',
      481: 'ResourceNotFoundException',
      482: 'InvalidRequestContentException',
      483: 'InvalidRuntimeException',
      484: 'ResourceConflictException',
    },
    detail: {
      tags: [],
      description:
        '<important> <p>For asynchronous function invocation, use <a>Invoke</a>.</p> </important> <p>Invokes a function asynchronously.</p>',
      operationId: 'InvokeAsync',
    },
  })
