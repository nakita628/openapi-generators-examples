import { Elysia, t } from 'elysia'
import { ErrorSchema, ErrorResponseSchema, FieldErrorSchema } from '../../components/schemas'
import { StreamModel } from './model'

export const stream = new Elysia()
  .model({ Error: ErrorSchema, ErrorResponse: ErrorResponseSchema, FieldError: FieldErrorSchema })
  .get('/stream/hep', () => { throw new Error('Not implemented') }, {
    response: { 101: t.Void(), 401: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: { tags: ['Stream'], summary: 'WebSocket HEP stream', operationId: 'hepStreamConnect' },
  })
