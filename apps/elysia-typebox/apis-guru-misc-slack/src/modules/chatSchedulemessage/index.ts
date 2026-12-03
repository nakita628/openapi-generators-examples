import { Elysia } from 'elysia'
import {
  DefsAppIdSchema,
  DefsBotIdSchema,
  DefsChannelSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTeamSchema,
  DefsUserIdSchema,
  ObjsBotProfileSchema,
} from '../../components/schemas'
import { ChatSchedulemessageModel } from './model'

export const chatSchedulemessage = new Elysia()
  .model({
    DefsAppId: DefsAppIdSchema,
    DefsBotId: DefsBotIdSchema,
    DefsChannel: DefsChannelSchema,
    DefsOkFalse: DefsOkFalseSchema,
    DefsOkTrue: DefsOkTrueSchema,
    DefsTeam: DefsTeamSchema,
    DefsUserId: DefsUserIdSchema,
    ObjsBotProfile: ObjsBotProfileSchema,
  })
  .post('/chat.scheduleMessage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ChatSchedulemessageModel.chat_scheduleMessageHeaders,
    body: ChatSchedulemessageModel.chat_scheduleMessageBody,
    response: {
      200: ChatSchedulemessageModel.chat_scheduleMessageResponse200,
      default: ChatSchedulemessageModel.chat_scheduleMessageResponsedefault,
    },
    detail: {
      tags: ['chat'],
      description: 'Schedules a message to be sent to a channel.',
      operationId: 'chat_scheduleMessage',
      security: [{ slackAuth: ['chat:write:user', 'chat:write:bot'] }],
    },
  })
