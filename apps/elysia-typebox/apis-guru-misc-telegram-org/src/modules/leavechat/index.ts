import { Elysia } from 'elysia'
import { ErrorSchema, ResponseParametersSchema } from '../../components/schemas'
import { LeavechatModel } from './model'

export const leavechat = new Elysia()
  .model({ Error: ErrorSchema, ResponseParameters: ResponseParametersSchema })
  .post('/leaveChat', ({ body }) => { throw new Error('Not implemented') }, {
    body: LeavechatModel.postLeaveChatBody,
    response: { 200: LeavechatModel.postLeaveChatResponse200, default: 'Error' },
    detail: {
      tags: [],
      description:
        'Use this method for your bot to leave a group, supergroup or channel. Returns *True* on success.',
      operationId: 'postLeaveChat',
    },
  })
