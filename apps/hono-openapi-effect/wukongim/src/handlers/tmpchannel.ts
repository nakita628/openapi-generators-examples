import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SuccessResponseSchema,
  TmpChannelSubscriberSetRequestSchema,
  ErrorResponseSchema,
} from '../components'

export const tmpchannelHandler = new Hono().post(
  '/tmpchannel/subscriber_set',
  describeRoute({
    summary: 'Set Temporary Channel Subscribers | 设置临时频道订阅者',
    description:
      'Set subscribers for a temporary channel. This is an internal API used for cluster node communication to manage temporary channel subscriptions.\n\n**功能说明：**\n- 设置临时频道的订阅者\n- 这是内部API，用于集群节点间通信\n- 临时频道用于特殊场景，如临时群组或会话\n- 会自动创建和管理频道标签（tag）\n\n**注意：** 此接口主要用于系统内部调用，不建议外部直接使用。',
    tags: ['Channel'],
    responses: {
      '200': {
        description: 'Temporary channel subscribers set successfully',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SuccessResponseSchema)),
          },
        },
      },
      '400': {
        description: 'Bad request - invalid parameters',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            examples: {
              missing_channel_id: {
                summary: 'Missing channel ID',
                value: { error: 'channel_id不能为空！' },
              },
              empty_uids: { summary: 'Empty UIDs', value: { error: 'uids不能为空！' } },
              special_characters: {
                summary: 'Special characters in channel ID',
                value: { error: '频道ID不能包含特殊字符！' },
              },
            },
          },
        },
      },
      '500': {
        description: 'Internal server error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            examples: {
              cluster_error: {
                summary: 'Cluster node error',
                value: { error: '获取频道所在节点失败！' },
              },
              tag_creation_error: {
                summary: 'Tag creation error',
                value: { error: '创建标签失败！' },
              },
            },
          },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(TmpChannelSubscriberSetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
