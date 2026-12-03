import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ErrorMessageStringSchema,
  GetQueryStateResponseSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  QueryStateStringSchema,
} from '../../components/schemas'
import { GetquerystateModel } from './model'

export const getquerystate = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ErrorMessageString: ErrorMessageStringSchema,
    GetQueryStateResponse: GetQueryStateResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    QueryStateString: QueryStateStringSchema,
  })
  .post('/GetQueryState', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetquerystateModel.GetQueryStateHeaders,
    body: GetquerystateModel.GetQueryStateBody,
    response: {
      200: 'GetQueryStateResponse',
      480: 'InternalServiceException',
      481: 'InvalidInputException',
      482: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Returns the state of a query previously submitted. Clients are expected to poll <code>GetQueryState</code> to monitor the current state of the planning before retrieving the work units. A query state is only visible to the principal that made the initial call to <code>StartQueryPlanning</code>.',
      operationId: 'GetQueryState',
    },
  })
