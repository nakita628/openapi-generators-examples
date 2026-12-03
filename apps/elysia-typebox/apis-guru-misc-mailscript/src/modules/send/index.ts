import { Elysia, t } from 'elysia'
import { ErrorResponseSchema, SendRequestSchema } from '../../components/schemas'
import { SendModel } from './model'

export const send = new Elysia()
  .model({ ErrorResponse: ErrorResponseSchema, SendRequest: SendRequestSchema })
  .post('/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SendRequest',
    response: { 200: t.Void(), 400: 'ErrorResponse', 403: 'ErrorResponse' },
    detail: { tags: ['send'], summary: 'Send an email', operationId: 'send' },
  })
