import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { ChatUnfurlModel } from './model'

export const chatUnfurl = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/chat.unfurl', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ChatUnfurlModel.chat_unfurlHeaders,
    body: ChatUnfurlModel.chat_unfurlBody,
    response: {
      200: ChatUnfurlModel.chat_unfurlResponse200,
      default: ChatUnfurlModel.chat_unfurlResponsedefault,
    },
    detail: {
      tags: ['chat'],
      description: 'Provide custom unfurl behavior for user-posted URLs',
      operationId: 'chat_unfurl',
      security: [{ slackAuth: ['links:write'] }],
    },
  })
