import { Elysia } from 'elysia'
import { DefsChannelSchema, DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { ChatGetpermalinkModel } from './model'

export const chatGetpermalink = new Elysia()
  .model({
    DefsChannel: DefsChannelSchema,
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
  })
  .get('/chat.getPermalink', ({ query }) => { throw new Error('Not implemented') }, {
    query: ChatGetpermalinkModel.chat_getPermalinkQuery,
    response: {
      200: ChatGetpermalinkModel.chat_getPermalinkResponse200,
      default: ChatGetpermalinkModel.chat_getPermalinkResponsedefault,
    },
    detail: {
      tags: ['chat'],
      description: 'Retrieve a permalink URL for a specific extant message',
      operationId: 'chat_getPermalink',
      security: [{ slackAuth: ['none'] }],
    },
  })
