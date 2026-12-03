import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { KickchatmemberModel } from './model'

export const kickchatmember = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/kickChatMember', ({ body }) => { throw new Error('Not implemented') }, {
    body: KickchatmemberModel.postKickChatMemberBody,
    response: { 200: KickchatmemberModel.postKickChatMemberResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        'Use this method to kick a user from a group, a supergroup or a channel. In the case of supergroups and channels, the user will not be able to return to the group on their own using invite links, etc., unless [unbanned](https://core.telegram.org/bots/api/#unbanchatmember) first. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Returns *True* on success.',
      operationId: 'postKickChatMember',
    },
  })
