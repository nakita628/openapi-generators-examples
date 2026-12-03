import { Elysia, t } from 'elysia'
import { As2OutgoingMessageEntitySchema } from '../../components/schemas'
import { As2OutgoingMessagesModel } from './model'

export const as2OutgoingMessages = new Elysia()
  .model({ As2OutgoingMessageEntity: As2OutgoingMessageEntitySchema })
  .get('/as2_outgoing_messages', ({ query }) => { throw new Error('Not implemented') }, {
    query: As2OutgoingMessagesModel.GetAs2OutgoingMessagesQuery,
    response: {
      200: As2OutgoingMessagesModel.GetAs2OutgoingMessagesResponse200,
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
      tags: ['as2_outgoing_messages'],
      summary: 'List As2 Outgoing Messages',
      description: 'List As2 Outgoing Messages',
      operationId: 'GetAs2OutgoingMessages',
    },
  })
