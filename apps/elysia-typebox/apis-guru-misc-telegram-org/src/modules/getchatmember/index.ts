import { Elysia } from 'elysia'
import {
  ChatMemberSchema,
  ErrorSchema,
  ResponseParametersSchema,
  UserSchema,
} from '../../components/schemas'
import { GetchatmemberModel } from './model'

export const getchatmember = new Elysia()
  .model({
    ChatMember: ChatMemberSchema,
    Error: ErrorSchema,
    ResponseParameters: ResponseParametersSchema,
    User: UserSchema,
  })
  .post('/getChatMember', ({ body }) => { throw new Error('Not implemented') }, {
    body: GetchatmemberModel.postGetChatMemberBody,
    response: { 200: GetchatmemberModel.postGetChatMemberResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        'Use this method to get information about a member of a chat. Returns a [ChatMember](https://core.telegram.org/bots/api/#chatmember) object on success.',
      operationId: 'postGetChatMember',
    },
  })
