import { Elysia, t } from 'elysia'
import { MessageSchema, ProblemDetailSchema } from '../../components/schemas'
import { MessagesModel } from './model'

export const messages = new Elysia()
  .model({ Message: MessageSchema, ProblemDetail: ProblemDetailSchema })
  .get('/:id/messages', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.story_id_messages_getParams,
    response: { 200: MessagesModel.story_id_messages_getResponse200, 401: 'ProblemDetail' },
    detail: {
      tags: ['Conversation'],
      summary: 'Conversation: List Conversation Messages',
      description: 'Get a list of messages that have been send in this story',
      operationId: 'story_id_messages_get',
    },
  })
  .post('/:id/messages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagesModel.story_id_messages_postParams,
    body: MessagesModel.story_id_messages_postBody,
    response: { 204: t.Void(), 400: 'ProblemDetail', 401: 'ProblemDetail', 404: 'ProblemDetail' },
    detail: {
      tags: ['Conversation'],
      summary: 'Conversation: Send a Message',
      description: "Add a message to the Story's conversation",
      operationId: 'story_id_messages_post',
    },
  })
