import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { ChatDeletescheduledmessageModel } from './model'

export const chatDeletescheduledmessage = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/chat.deleteScheduledMessage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ChatDeletescheduledmessageModel.chat_deleteScheduledMessageHeaders,
    body: ChatDeletescheduledmessageModel.chat_deleteScheduledMessageBody,
    response: {
      200: ChatDeletescheduledmessageModel.chat_deleteScheduledMessageResponse200,
      default: ChatDeletescheduledmessageModel.chat_deleteScheduledMessageResponsedefault,
    },
    detail: {
      tags: ['chat'],
      description: 'Deletes a pending scheduled message from the queue.',
      operationId: 'chat_deleteScheduledMessage',
      security: [{ slackAuth: ['chat:write:user', 'chat:write:bot'] }],
    },
  })
