import { Elysia, t } from 'elysia'
import {
  AuthenticationErrorSchema,
  AuthorizationErrorSchema,
  ErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { WebcronModel } from './model'

export const webcron = new Elysia()
  .model({
    AuthenticationError: AuthenticationErrorSchema,
    AuthorizationError: AuthorizationErrorSchema,
    Error: ErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/webcron', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: WebcronModel.getWebcronHeaders,
    response: {
      200: t.Void(),
      401: 'AuthenticationError',
      403: 'AuthorizationError',
      422: 'ValidationError',
      default: 'Error',
    },
    detail: {
      tags: ['webcron'],
      summary: 'Executes the task scheduler via a webcron service',
      description: 'Executes the task scheduler via a webcron service',
      operationId: 'getWebcron',
    },
  })
