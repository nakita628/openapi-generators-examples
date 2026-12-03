import { Elysia } from 'elysia'
import {
  ErrorResponseSchema,
  SuccessResponseSchema,
  TmpChannelSubscriberSetRequestSchema,
} from '../../components/schemas'
import { TmpchannelModel } from './model'

export const tmpchannel = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    SuccessResponse: SuccessResponseSchema,
    TmpChannelSubscriberSetRequest: TmpChannelSubscriberSetRequestSchema,
  })
  .post('/tmpchannel/subscriber_set', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TmpChannelSubscriberSetRequest',
    response: { 200: 'SuccessResponse', 400: 'ErrorResponse', 500: 'ErrorResponse' },
    detail: {
      tags: ['Channel'],
      summary: 'Set Temporary Channel Subscribers | 设置临时频道订阅者',
      description:
        'Set subscribers for a temporary channel. This is an internal API used for cluster node communication to manage temporary channel subscriptions.\n\n**功能说明：**\n- 设置临时频道的订阅者\n- 这是内部API，用于集群节点间通信\n- 临时频道用于特殊场景，如临时群组或会话\n- 会自动创建和管理频道标签（tag）\n\n**注意：** 此接口主要用于系统内部调用，不建议外部直接使用。',
      operationId: 'postTmpchannelSubscriber_set',
    },
  })
