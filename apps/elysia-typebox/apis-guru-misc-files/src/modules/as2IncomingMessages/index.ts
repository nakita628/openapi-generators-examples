import { Elysia, t } from 'elysia'
import { As2IncomingMessageEntitySchema } from '../../components/schemas'
import { As2IncomingMessagesModel } from './model'

export const as2IncomingMessages = new Elysia()
  .model({ As2IncomingMessageEntity: As2IncomingMessageEntitySchema })
  .get('/as2_incoming_messages', ({ query }) => { throw new Error('Not implemented') }, {
    query: As2IncomingMessagesModel.GetAs2IncomingMessagesQuery,
    response: {
      200: As2IncomingMessagesModel.GetAs2IncomingMessagesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['as2_incoming_messages'],
      summary: 'List As2 Incoming Messages',
      description: 'List As2 Incoming Messages',
      operationId: 'GetAs2IncomingMessages',
    },
  })
