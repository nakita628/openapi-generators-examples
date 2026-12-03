import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { UnbanchatmemberModel } from './model'

export const unbanchatmember = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/unbanChatMember', ({ body }) => { throw new Error('Not implemented') }, {
    body: UnbanchatmemberModel.postUnbanChatMemberBody,
    response: { 200: UnbanchatmemberModel.postUnbanChatMemberResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        "Use this method to unban a previously kicked user in a supergroup or channel. The user will **not** return to the group or channel automatically, but will be able to join via link, etc. The bot must be an administrator for this to work. By default, this method guarantees that after the call the user is not a member of the chat, but will be able to join it. So if the user is a member of the chat they will also be **removed** from the chat. If you don't want this, use the parameter *only\\_if\\_banned*. Returns *True* on success.",
      operationId: 'postUnbanChatMember',
    },
  })
