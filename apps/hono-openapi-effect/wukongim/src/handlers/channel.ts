import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  SuccessResponseSchema,
  ChannelCreateRequestSchema,
  ChannelInfoRequestSchema,
  ChannelRequestSchema,
  ChannelDeleteRequestSchema,
  SubscriberAddRequestSchema,
  SubscriberRemoveRequestSchema,
  MessageResponseSchema,
  BlacklistRequestSchema,
  WhitelistRequestSchema,
  ChannelMessageSyncRequestSchema,
  ChannelMessageSyncResponseSchema,
  ErrorResponseSchema,
} from '../components'

export const channelHandler = new Hono()
  .post(
    '/channel',
    describeRoute({
      summary: 'Create or Update Channel | 创建或更新频道',
      description:
        'Create a new channel or update an existing channel with basic information and initial subscribers. This is the primary endpoint for channel management.\n\n**功能说明：**\n- 创建新频道或更新现有频道\n- 设置频道基本信息（大群、禁言、解散等状态）\n- 添加初始订阅者（不支持个人频道）\n- 支持重置订阅者列表\n- 个人频道支持陌生人消息设置\n\n**Channel Types:**\n- 1: Person channel (个人频道) - Direct messaging\n- 2: Group channel (群组频道) - Group messaging\n- Other values: Custom channel types\n\n**Important Notes:**\n- Person channels (channel_type=1) do not support subscribers\n- Use reset=1 to replace all existing subscribers\n- Special characters in channel_id are not allowed\n- System will automatically route to appropriate cluster node',
      tags: ['Channel'],
      responses: {
        '200': {
          description: 'Channel created/updated successfully',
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
                invalid_channel_type: {
                  summary: 'Invalid channel type',
                  value: { error: '频道类型不能为0！' },
                },
                special_characters: {
                  summary: 'Special characters in channel ID',
                  value: { error: '频道ID不能包含特殊字符！' },
                },
                person_channel_subscribers: {
                  summary: 'Person channel with subscribers',
                  value: { error: '个人频道不支持订阅者！' },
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
                create_channel_error: {
                  summary: 'Create channel error',
                  value: { error: '创建频道失败！' },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ChannelCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/info',
    describeRoute({
      summary: 'Update Channel Info | 更新频道信息',
      description:
        'Update or add channel basic information without affecting subscribers. This endpoint only modifies channel metadata and settings.\n\n**功能说明：**\n- 更新或添加频道基本信息\n- 不影响现有订阅者\n- 支持设置大群、禁言、解散等状态\n- 个人频道支持陌生人消息设置\n- 自动路由到相应集群节点\n\n**Use Cases:**\n- Change channel ban status\n- Enable/disable large group mode\n- Update send ban settings\n- Configure stranger message permissions for person channels',
      tags: ['Channel'],
      responses: {
        '200': {
          description: 'Channel info updated successfully',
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
                invalid_channel_type: {
                  summary: 'Invalid channel type',
                  value: { error: '频道类型不能为0！' },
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
                update_info_error: {
                  summary: 'Update info error',
                  value: { error: '更新频道信息失败！' },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ChannelInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/delete',
    describeRoute({
      summary: 'Delete Channel | 删除频道',
      description:
        'Delete a channel permanently. This will disband the channel and clear all messages. Not supported for person channels.\n\n**功能说明：**\n- 永久删除频道\n- 解散频道并清除所有消息\n- 不支持个人频道（channel_type=1）\n- 会自动清理相关订阅者和会话\n- 操作不可逆，请谨慎使用\n\n**Warning:** This operation is irreversible. All channel data including messages, subscribers, and settings will be permanently lost.',
      tags: ['Channel'],
      responses: {
        '200': {
          description: 'Channel deleted successfully',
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
                person_channel_not_supported: {
                  summary: 'Person channel not supported',
                  value: { error: '不支持删除个人频道！' },
                },
                invalid_channel_type: {
                  summary: 'Invalid channel type',
                  value: { error: '频道类型不能为1！' },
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
                delete_channel_error: {
                  summary: 'Delete channel error',
                  value: { error: '删除频道失败！' },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ChannelDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/subscriber_add',
    describeRoute({
      summary: 'Add Channel Subscribers | 添加频道订阅者',
      description:
        "Add subscribers to a channel. Not supported for person channels. Will create the channel if it doesn't exist.\n\n**功能说明：**\n- 向频道添加订阅者\n- 不支持个人频道（channel_type=1）\n- 如果频道不存在会自动创建\n- 支持重置现有订阅者\n- 会自动创建相关会话\n\n**Use Cases:**\n- Add new members to a group\n- Bulk add subscribers\n- Reset entire subscriber list\n- Create channel with initial subscribers",
      tags: ['Channel'],
      responses: {
        '200': {
          description: 'Subscribers added successfully',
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
                person_channel_not_supported: {
                  summary: 'Person channel not supported',
                  value: { error: '个人频道不支持订阅者！' },
                },
                empty_subscribers: {
                  summary: 'Empty subscribers',
                  value: { error: 'subscribers不能为空！' },
                },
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
                add_subscribers_error: {
                  summary: 'Add subscribers error',
                  value: { error: '添加订阅者失败！' },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriberAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/subscriber_remove',
    describeRoute({
      summary: 'Remove Channel Subscribers | 移除频道订阅者',
      description:
        'Remove subscribers from a channel. Not supported for person channels. Will also delete their conversations with the channel.\n\n**功能说明：**\n- 从频道移除订阅者\n- 不支持个人频道（channel_type=1）\n- 会自动删除被移除用户的相关会话\n- 被移除用户将无法接收频道消息\n\n**Use Cases:**\n- Remove members from a group\n- Bulk remove subscribers\n- Clean up inactive users\n- Manage group membership',
      tags: ['Channel'],
      responses: {
        '200': {
          description: 'Subscribers removed successfully',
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
                person_channel_not_supported: {
                  summary: 'Person channel not supported',
                  value: { error: '个人频道不支持订阅者操作！' },
                },
                empty_subscribers: {
                  summary: 'Empty subscribers',
                  value: { error: 'subscribers不能为空！' },
                },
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
                remove_subscribers_error: {
                  summary: 'Remove subscribers error',
                  value: { error: '移除订阅者失败！' },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(SubscriberRemoveRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/subscriber_remove_all',
    describeRoute({
      summary: 'Remove All Channel Subscribers | 移除频道所有订阅者',
      description:
        'Remove all subscribers from a channel. Not supported for person channels. Will also delete all related conversations and tags.\n\n**功能说明：**\n- 移除频道的所有订阅者\n- 不支持个人频道（channel_type=1）\n- 会自动删除所有相关会话\n- 会清除频道标签（tag）\n\n**Use Cases:**\n- Clear all members from a group\n- Reset channel membership\n- Prepare channel for deletion',
      tags: ['Channel'],
      responses: {
        '200': {
          description: 'All subscribers removed successfully',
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
                invalid_channel_type: {
                  summary: 'Invalid channel type',
                  value: { error: '频道类型不能为0！' },
                },
                person_channel_not_supported: {
                  summary: 'Person channel not supported',
                  value: { error: '个人频道不支持此操作！' },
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
                remove_all_subscribers_error: {
                  summary: 'Remove all subscribers error',
                  value: { error: '移除所有订阅者失败！' },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/messagesync',
    describeRoute({
      summary: 'Sync Channel Messages',
      description:
        'Synchronize messages from a channel with pagination support. For stream messages, response can include merged event state (`event_meta`) and sync hint (`event_sync_hint`).',
      tags: ['Message'],
      responses: {
        '200': {
          description: 'Channel messages synchronized successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelMessageSyncResponseSchema)),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ChannelMessageSyncRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel/max_message_seq',
    describeRoute({
      summary: 'Get Channel Max Message Sequence',
      description: 'Get the maximum message sequence number for a channel',
      tags: ['Message'],
      responses: {
        '200': {
          description: 'Maximum message sequence',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message_seq: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum message sequence number',
                        jsonSchemaExamples: [12345],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.String,
          channel_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel/last_message',
    describeRoute({
      summary: 'Get Channel Last Message',
      description:
        'Get the last message of a channel. For personal channels, login_uid is required to construct the correct channel identifier.',
      tags: ['Message'],
      responses: {
        '200': {
          description: 'Last message of the channel',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageResponseSchema)),
            },
          },
        },
        '404': { description: 'Channel not found or no messages in channel' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.String,
          channel_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2]))),
          login_uid: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/blacklist_add',
    describeRoute({
      summary: 'Add Channel Blacklist | 添加频道黑名单',
      description:
        'Add users to channel blacklist. Blacklisted users cannot send or receive messages in the channel and their conversations will be deleted.\n\n**功能说明：**\n- 将用户添加到频道黑名单\n- 黑名单用户无法在频道中发送或接收消息\n- 会自动删除黑名单用户的相关会话\n- 不支持个人频道（channel_type=1）\n- 直播频道（live channel）不处理会话删除',
      tags: ['Channel'],
      responses: {
        '200': {
          description: 'Users added to blacklist successfully',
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
                invalid_channel_type: {
                  summary: 'Invalid channel type',
                  value: { error: '频道类型不能为0！' },
                },
                empty_uids: { summary: 'Empty UIDs', value: { error: 'uids不能为空！' } },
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
                add_blacklist_error: {
                  summary: 'Add blacklist error',
                  value: { error: '添加黑名单失败！' },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(BlacklistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/blacklist_set',
    describeRoute({
      summary: 'Set Channel Blacklist | 设置频道黑名单',
      description:
        'Set (replace) the entire blacklist for a channel. This will remove all existing blacklist entries and replace them with the provided list.\n\n**功能说明：**\n- 设置（替换）频道的完整黑名单\n- 会先清除所有现有黑名单条目，然后添加新的条目\n- 如果UIDs为空，则清空整个黑名单\n- 会自动删除黑名单用户的相关会话\n- 直播频道（live channel）不处理会话删除',
      tags: ['Channel'],
      responses: {
        '200': {
          description: 'Blacklist set successfully',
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
                  value: { error: '频道ID不能为空！' },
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
                remove_all_error: {
                  summary: 'Remove all blacklist error',
                  value: { error: '移除所有黑名单失败！' },
                },
                add_blacklist_error: {
                  summary: 'Add blacklist error',
                  value: { error: '添加黑名单失败！' },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(BlacklistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/blacklist_remove',
    describeRoute({
      summary: 'Remove Channel Blacklist | 移除频道黑名单',
      description:
        'Remove specific users from channel blacklist. Removed users will have their conversations restored if applicable.\n\n**功能说明：**\n- 从频道黑名单中移除指定用户\n- 会恢复被移除用户的会话（如果适用）\n- 直播频道（live channel）不处理会话恢复',
      tags: ['Channel'],
      responses: {
        '200': {
          description: 'Users removed from blacklist successfully',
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
                invalid_channel_type: {
                  summary: 'Invalid channel type',
                  value: { error: '频道类型不能为0！' },
                },
                empty_uids: { summary: 'Empty UIDs', value: { error: 'uids不能为空！' } },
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
                remove_blacklist_error: {
                  summary: 'Remove blacklist error',
                  value: { error: '移除黑名单失败！' },
                },
                add_conversation_error: {
                  summary: 'Add conversation error',
                  value: { error: '添加会话失败！' },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(BlacklistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/blacklist_remove_all',
    describeRoute({
      summary: 'Remove All Channel Blacklist | 移除频道所有黑名单',
      description:
        'Remove all users from channel blacklist.\n\n**功能说明：**\n- 移除频道的所有黑名单用户\n- 清空后所有之前被拉黑的用户可以重新访问频道\n- 支持所有频道类型',
      tags: ['Channel'],
      responses: {
        '200': {
          description: 'All blacklist entries removed successfully',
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
                invalid_channel_type: {
                  summary: 'Invalid channel type',
                  value: { error: '频道类型不能为0！' },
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
                remove_all_blacklist_error: {
                  summary: 'Remove all blacklist error',
                  value: { error: '移除所有黑名单失败！' },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/whitelist_add',
    describeRoute({
      summary: 'Add Channel Whitelist | 添加频道白名单',
      description:
        'Add users to channel whitelist. Only whitelisted users can send messages to the channel when whitelist mode is enabled.\n\n**功能说明：**\n- 将用户添加到频道白名单\n- 启用白名单模式时，只有白名单用户可以向频道发送消息\n- 对于个人频道，会自动创建相关会话\n- 支持所有频道类型',
      tags: ['Channel'],
      responses: {
        '200': {
          description: 'Users added to whitelist successfully',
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
                invalid_channel_type: {
                  summary: 'Invalid channel type',
                  value: { error: '频道类型不能为0！' },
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
                add_whitelist_error: {
                  summary: 'Add whitelist error',
                  value: { error: '添加白名单失败！' },
                },
                add_conversation_error: {
                  summary: 'Add conversation error',
                  value: { error: '添加会话失败！' },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WhitelistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/whitelist_set',
    describeRoute({
      summary: 'Set Channel Whitelist | 设置频道白名单',
      description:
        'Set (replace) the entire whitelist for a channel. This will remove all existing whitelist entries and replace them with the provided list.\n\n**功能说明：**\n- 设置（替换）频道的完整白名单\n- 会先清除所有现有白名单条目，然后添加新的条目\n- 如果UIDs为空，则清空整个白名单\n- 支持所有频道类型',
      tags: ['Channel'],
      responses: {
        '200': {
          description: 'Whitelist set successfully',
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
                  value: { error: '频道ID不能为空！' },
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
                remove_all_error: {
                  summary: 'Remove all whitelist error',
                  value: { error: '移除所有白明单失败！' },
                },
                add_whitelist_error: {
                  summary: 'Add whitelist error',
                  value: { error: '添加白名单失败！' },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WhitelistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/whitelist_remove',
    describeRoute({
      summary: 'Remove Channel Whitelist | 移除频道白名单',
      description:
        'Remove specific users from channel whitelist.\n\n**功能说明：**\n- 从频道白名单中移除指定用户\n- 移除后用户将无法向频道发送消息（如果启用白名单模式）\n- 支持所有频道类型',
      tags: ['Channel'],
      responses: {
        '200': {
          description: 'Users removed from whitelist successfully',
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
                invalid_channel_type: {
                  summary: 'Invalid channel type',
                  value: { error: '频道类型不能为0！' },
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
                remove_whitelist_error: {
                  summary: 'Remove whitelist error',
                  value: { error: '移除白名单失败！' },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(WhitelistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/channel/whitelist_remove_all',
    describeRoute({
      summary: 'Remove All Channel Whitelist | 移除频道所有白名单',
      description:
        'Remove all users from channel whitelist.\n\n**功能说明：**\n- 移除频道的所有白名单用户\n- 清空后如果频道启用白名单模式，将没有用户可以发送消息\n- 支持所有频道类型',
      tags: ['Channel'],
      responses: {
        '200': {
          description: 'All whitelist entries removed successfully',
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
                invalid_channel_type: {
                  summary: 'Invalid channel type',
                  value: { error: '频道类型不能为0！' },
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
                remove_all_whitelist_error: {
                  summary: 'Remove all whitelist error',
                  value: { error: '移除所有白名单失败！' },
                },
              },
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(ChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/channel/whitelist',
    describeRoute({
      summary: 'Get Channel Whitelist',
      description: 'Get channel whitelist users',
      tags: ['Channel'],
      responses: {
        '200': {
          description: 'Channel whitelist users',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel_id: Schema.String,
          channel_type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
