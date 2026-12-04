import { Elysia } from 'elysia'
import { AddShareSchema, ErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { IndexPhpModel } from './model'

export const indexPhp = new Elysia()
  .model({ AddShare: AddShareSchema, Error: ErrorSchema, ValidationError: ValidationErrorSchema })
  .post('/index.php/ocm/shares', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexPhpModel.requestHandlerAddShareBody,
    response: { 201: 'AddShare', 400: 'ValidationError', 501: 'Error' },
    detail: {
      tags: ['request_handler'],
      summary: 'Add share',
      operationId: 'request_handler-add-share',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
  .post('/index.php/ocm/notifications', ({ body }) => { throw new Error('Not implemented') }, {
    body: IndexPhpModel.requestHandlerReceiveNotificationBody,
    response: {
      201: IndexPhpModel.requestHandlerReceiveNotificationResponse201,
      400: 'ValidationError',
      403: 'Error',
      501: 'Error',
    },
    detail: {
      tags: ['request_handler'],
      summary: 'Send a notification about a known share or resource',
      operationId: 'request_handler-receive-notification',
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    },
  })
