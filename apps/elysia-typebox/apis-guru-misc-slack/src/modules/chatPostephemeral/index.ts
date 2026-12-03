import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, DefsTsSchema } from '../../components/schemas'
import { ChatPostephemeralModel } from './model'

export const chatPostephemeral = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema, DefsTs: DefsTsSchema })
  .post('/chat.postEphemeral', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ChatPostephemeralModel.chat_postEphemeralHeaders,
    body: ChatPostephemeralModel.chat_postEphemeralBody,
    response: {
      200: ChatPostephemeralModel.chat_postEphemeralResponse200,
      default: ChatPostephemeralModel.chat_postEphemeralResponsedefault,
    },
    detail: {
      tags: ['chat'],
      description: 'Sends an ephemeral message to a user in a channel.',
      operationId: 'chat_postEphemeral',
      security: [{ slackAuth: ['chat:write:user', 'chat:write:bot'] }],
    },
  })
