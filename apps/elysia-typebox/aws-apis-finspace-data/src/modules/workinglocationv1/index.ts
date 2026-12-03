import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetWorkingLocationResponseSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  StringValueLength1to1024Schema,
  StringValueLength1to63Schema,
} from '../../components/schemas'
import { Workinglocationv1Model } from './model'

export const workinglocationv1 = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetWorkingLocationResponse: GetWorkingLocationResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    StringValueLength1to1024: StringValueLength1to1024Schema,
    StringValueLength1to63: StringValueLength1to63Schema,
  })
  .post('/workingLocationV1', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: Workinglocationv1Model.GetWorkingLocationHeaders,
    body: Workinglocationv1Model.GetWorkingLocationBody,
    response: {
      200: 'GetWorkingLocationResponse',
      480: 'InternalServerException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'A temporary Amazon S3 location, where you can copy your files from a source location to stage or use as a scratch space in FinSpace notebook.',
      operationId: 'GetWorkingLocation',
    },
  })
