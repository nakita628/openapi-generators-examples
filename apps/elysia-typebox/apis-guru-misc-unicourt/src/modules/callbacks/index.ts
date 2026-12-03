import { Elysia } from 'elysia'
import { CallbackListResponseSchema, ExceptionSchema } from '../../components/schemas'
import { CallbacksModel } from './model'

export const callbacks = new Elysia()
  .model({ CallbackListResponse: CallbackListResponseSchema, Exception: ExceptionSchema })
  .get('/callbacks', ({ query }) => { throw new Error('Not implemented') }, {
    query: CallbacksModel.getCallbacksQuery,
    response: { 200: 'CallbackListResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Callback API'],
      summary: 'Get list of callback types with count for a requested Date.',
      description: 'Get list of callback types with count for a requested Date.',
      operationId: 'getCallbacks',
      security: [{ bearerAuth: [] }],
    },
  })
