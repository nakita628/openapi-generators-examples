import { Elysia } from 'elysia'
import {
  ChatMemberSchema,
  ErrorSchema,
  ResponseParametersSchema,
  UserSchema,
} from '../../components/schemas'
import { GetchatadministratorsModel } from './model'

export const getchatadministrators = new Elysia()
  .model({
    ChatMember: ChatMemberSchema,
    Error: ErrorSchema,
    ResponseParameters: ResponseParametersSchema,
    User: UserSchema,
  })
  .post('/getChatAdministrators', ({ body }) => { throw new Error('Not implemented') }, {
    body: GetchatadministratorsModel.postGetChatAdministratorsBody,
    response: {
      200: GetchatadministratorsModel.postGetChatAdministratorsResponse200,
      default: 'Error',
    },
    detail: {
      tags: [],
      description:
        'Use this method to get a list of administrators in a chat. On success, returns an Array of [ChatMember](https://core.telegram.org/bots/api/#chatmember) objects that contains information about all chat administrators except other bots. If the chat is a group or a supergroup and no administrators were appointed, only the creator will be returned.',
      operationId: 'postGetChatAdministrators',
    },
  })
