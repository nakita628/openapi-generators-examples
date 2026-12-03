import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InitializeServiceResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { InitializeserviceModel } from './model'

export const initializeservice = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InitializeServiceResponse: InitializeServiceResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/InitializeService', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: InitializeserviceModel.InitializeServiceHeaders,
    response: {
      204: 'InitializeServiceResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Initialize Application Migration Service.',
      operationId: 'InitializeService',
    },
  })
