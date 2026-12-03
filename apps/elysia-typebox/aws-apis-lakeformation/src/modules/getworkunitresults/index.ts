import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ExpiredExceptionSchema,
  GetWorkUnitResultsResponseSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  ResultStreamSchema,
  ThrottledExceptionSchema,
} from '../../components/schemas'
import { GetworkunitresultsModel } from './model'

export const getworkunitresults = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ExpiredException: ExpiredExceptionSchema,
    GetWorkUnitResultsResponse: GetWorkUnitResultsResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResultStream: ResultStreamSchema,
    ThrottledException: ThrottledExceptionSchema,
  })
  .post('/GetWorkUnitResults', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetworkunitresultsModel.GetWorkUnitResultsHeaders,
    body: GetworkunitresultsModel.GetWorkUnitResultsBody,
    response: {
      200: 'GetWorkUnitResultsResponse',
      480: 'InternalServiceException',
      481: 'InvalidInputException',
      482: 'AccessDeniedException',
      483: 'ExpiredException',
      484: 'ThrottledException',
    },
    detail: {
      tags: [],
      description:
        'Returns the work units resulting from the query. Work units can be executed in any order and in parallel. ',
      operationId: 'GetWorkUnitResults',
    },
  })
