import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { PromotechatmemberModel } from './model'

export const promotechatmember = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/promoteChatMember', ({ body }) => { throw new Error('Not implemented') }, {
    body: PromotechatmemberModel.postPromoteChatMemberBody,
    response: { 200: PromotechatmemberModel.postPromoteChatMemberResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        'Use this method to promote or demote a user in a supergroup or a channel. The bot must be an administrator in the chat for this to work and must have the appropriate admin rights. Pass *False* for all boolean parameters to demote a user. Returns *True* on success.',
      operationId: 'postPromoteChatMember',
    },
  })
