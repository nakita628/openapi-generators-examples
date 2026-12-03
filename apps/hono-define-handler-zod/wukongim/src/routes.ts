import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const IMAddressResponseSchema = z.object({
  tcp_addr: z
    .string()
    .meta({ examples: ['127.0.0.1:5100'] })
    .exactOptional(),
  ws_addr: z
    .string()
    .meta({ examples: ['ws://127.0.0.1:5200'] })
    .exactOptional(),
  wss_addr: z
    .string()
    .meta({ examples: ['wss://127.0.0.1:5300'] })
    .exactOptional(),
})

export type IMAddressResponse = z.infer<typeof IMAddressResponseSchema>

export const BatchIMAddressResponseSchema = z.object({
  uids: z.array(z.string()).exactOptional(),
  tcp_addr: z
    .string()
    .meta({ examples: ['127.0.0.1:5100'] })
    .exactOptional(),
  ws_addr: z
    .string()
    .meta({ examples: ['ws://127.0.0.1:5200'] })
    .exactOptional(),
  wss_addr: z
    .string()
    .meta({ examples: ['wss://127.0.0.1:5300'] })
    .exactOptional(),
})

export type BatchIMAddressResponse = z.infer<typeof BatchIMAddressResponseSchema>

export const UpdateTokenRequestSchema = z.object({
  uid: z.string().meta({ examples: ['user123'] }),
  token: z.string().meta({ examples: ['new_auth_token_here'] }),
  device_flag: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  device_level: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
})

export type UpdateTokenRequest = z.infer<typeof UpdateTokenRequestSchema>

export const DeviceQuitRequestSchema = z.object({
  uid: z.string().meta({ examples: ['user123'] }),
  device_flag: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
})

export type DeviceQuitRequest = z.infer<typeof DeviceQuitRequestSchema>

export const OnlineStatusResponseSchema = z.object({
  uid: z
    .string()
    .meta({ examples: ['user123'] })
    .exactOptional(),
  online: z
    .union([z.literal(0), z.literal(1)])
    .meta({ examples: [1] })
    .exactOptional(),
  device_flag: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
})

export type OnlineStatusResponse = z.infer<typeof OnlineStatusResponseSchema>

export const SystemUidsRequestSchema = z.object({
  uids: z.array(z.string()).meta({ examples: [['system', 'admin', 'bot']] }),
})

export type SystemUidsRequest = z.infer<typeof SystemUidsRequestSchema>

export const SuccessResponseSchema = z.object({
  status: z
    .string()
    .meta({ examples: ['ok'] })
    .exactOptional(),
})

export type SuccessResponse = z.infer<typeof SuccessResponseSchema>

export const ConnectionRequestSchema = z.object({
  uid: z.string().meta({ examples: ['user123'] }),
  conn_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [12345] }),
  node_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  op_node_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
})

export type ConnectionRequest = z.infer<typeof ConnectionRequestSchema>

export const ChannelCreateRequestSchema = z
  .object({
    channel_id: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description: 'Channel ID. Cannot be empty or contain special characters.',
        examples: ['group123'],
      }),
    channel_type: z
      .int()
      .min(1)
      .max(255)
      .meta({ description: 'Channel type. Cannot be 0. (1=person, 2=group, etc.)', examples: [2] }),
    large: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          "Whether it's a large group (0=no, 1=yes). Large groups have different performance characteristics.",
        examples: [0],
      })
      .exactOptional(),
    ban: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          'Whether the channel is banned (0=no, 1=yes). Banned channels prevent all users from sending/receiving messages except system accounts.',
        examples: [0],
      })
      .exactOptional(),
    disband: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          'Whether the channel is disbanded (0=no, 1=yes). Disbanded channels are marked as deleted.',
        examples: [0],
      })
      .exactOptional(),
    send_ban: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          'Whether sending messages is banned (0=no, 1=yes). When enabled, all members cannot send messages but can receive them. For person channels, the user can receive but not send messages.',
        examples: [0],
      })
      .exactOptional(),
    allow_stranger: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          'Whether to allow strangers to send messages (0=no, 1=yes). Currently only supported for person channels. When enabled, strangers can send messages to the user.',
        examples: [0],
      })
      .exactOptional(),
    reset: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          'Whether to reset subscribers (0=no, 1=yes). When enabled, all existing subscribers will be removed before adding new ones.',
        examples: [0],
      })
      .exactOptional(),
    subscribers: z
      .array(z.string())
      .meta({
        description:
          'List of initial subscriber user IDs. Not supported for person channels (channel_type=1).',
        examples: [['user1', 'user2', 'user3']],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request to create or update a channel with its basic information and initial subscribers.',
    examples: [
      {
        channel_id: 'group123',
        channel_type: 2,
        large: 0,
        ban: 0,
        send_ban: 0,
        subscribers: ['user1', 'user2', 'user3'],
      },
      { channel_id: 'user123', channel_type: 1, allow_stranger: 1, send_ban: 0 },
      {
        channel_id: 'group123',
        channel_type: 2,
        reset: 1,
        subscribers: ['new_user1', 'new_user2'],
      },
    ],
  })

export type ChannelCreateRequest = z.infer<typeof ChannelCreateRequestSchema>

export const ChannelInfoRequestSchema = z
  .object({
    channel_id: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'Channel ID. Cannot be empty.', examples: ['group123'] }),
    channel_type: z
      .int()
      .min(1)
      .max(255)
      .meta({ description: 'Channel type. Cannot be 0. (1=person, 2=group, etc.)', examples: [2] }),
    large: z
      .union([z.literal(0), z.literal(1)])
      .meta({ description: "Whether it's a large group (0=no, 1=yes)", examples: [0] })
      .exactOptional(),
    ban: z
      .union([z.literal(0), z.literal(1)])
      .meta({ description: 'Whether the channel is banned (0=no, 1=yes)', examples: [0] })
      .exactOptional(),
    disband: z
      .union([z.literal(0), z.literal(1)])
      .meta({ description: 'Whether the channel is disbanded (0=no, 1=yes)', examples: [0] })
      .exactOptional(),
    send_ban: z
      .union([z.literal(0), z.literal(1)])
      .meta({ description: 'Whether sending messages is banned (0=no, 1=yes)', examples: [0] })
      .exactOptional(),
    allow_stranger: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          'Whether to allow strangers to send messages (0=no, 1=yes). Only supported for person channels.',
        examples: [0],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request to update or add channel basic information without affecting subscribers.',
    examples: [
      { channel_id: 'group123', channel_type: 2, large: 1, ban: 0, send_ban: 0 },
      { channel_id: 'user123', channel_type: 1, allow_stranger: 1, send_ban: 0 },
    ],
  })

export type ChannelInfoRequest = z.infer<typeof ChannelInfoRequestSchema>

export const ChannelRequestSchema = z
  .object({
    channel_id: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'Channel ID. Cannot be empty.', examples: ['group123'] }),
    channel_type: z
      .int()
      .min(1)
      .max(255)
      .meta({ description: 'Channel type (1=person, 2=group, etc.)', examples: [2] }),
  })
  .meta({ description: 'Generic channel request containing only channel_id and channel_type.' })

export type ChannelRequest = z.infer<typeof ChannelRequestSchema>

export const ChannelDeleteRequestSchema = z
  .object({
    channel_id: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'Channel ID to delete. Cannot be empty.', examples: ['group123'] }),
    channel_type: z
      .int()
      .min(2)
      .max(255)
      .meta({
        description: 'Channel type. Cannot be 1 (person channel). (2=group, etc.)',
        examples: [2],
      }),
  })
  .meta({
    description:
      'Request to delete a channel. This will disband the channel and clear all messages. Not supported for person channels.',
  })

export type ChannelDeleteRequest = z.infer<typeof ChannelDeleteRequestSchema>

export const SubscriberAddRequestSchema = z
  .object({
    channel_id: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description: 'Channel ID. Cannot be empty or contain special characters.',
        examples: ['group123'],
      }),
    channel_type: z
      .int()
      .min(0)
      .max(255)
      .meta({
        description: 'Channel type. Defaults to 2 (group) if 0. Cannot be 1 (person channel).',
        examples: [2],
      }),
    reset: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          'Whether to reset existing subscribers (0=no, 1=yes). When enabled, all existing subscribers will be removed before adding new ones.',
        examples: [0],
      })
      .exactOptional(),
    temp_subscriber: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          'Whether these are temporary subscribers (0=no, 1=yes). Temporary subscribers are no longer supported in new versions.',
        examples: [0],
      })
      .exactOptional(),
    subscribers: z
      .array(z.string())
      .min(1)
      .meta({
        description: 'List of user IDs to add as subscribers. Cannot be empty.',
        examples: [['user1', 'user2', 'user3']],
      }),
  })
  .meta({
    description:
      "Request to add subscribers to a channel. Not supported for person channels. Will create the channel if it doesn't exist.",
    examples: [
      { channel_id: 'group123', channel_type: 2, reset: 0, subscribers: ['user4', 'user5'] },
      {
        channel_id: 'group123',
        channel_type: 2,
        reset: 1,
        subscribers: ['user1', 'user2', 'user3'],
      },
    ],
  })

export type SubscriberAddRequest = z.infer<typeof SubscriberAddRequestSchema>

export const SubscriberRemoveRequestSchema = z
  .object({
    channel_id: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description: 'Channel ID. Cannot be empty or contain special characters.',
        examples: ['group123'],
      }),
    channel_type: z
      .int()
      .min(2)
      .max(255)
      .meta({
        description: 'Channel type. Cannot be 1 (person channel). (2=group, etc.)',
        examples: [2],
      }),
    temp_subscriber: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          'Whether these are temporary subscribers (0=no, 1=yes). Temporary subscribers are no longer supported in new versions.',
        examples: [0],
      })
      .exactOptional(),
    subscribers: z
      .array(z.string())
      .min(1)
      .meta({
        description: 'List of user IDs to remove from subscribers. Cannot be empty.',
        examples: [['user1', 'user2', 'user3']],
      }),
  })
  .meta({
    description:
      'Request to remove subscribers from a channel. Not supported for person channels. Will also delete their conversations.',
  })

export type SubscriberRemoveRequest = z.infer<typeof SubscriberRemoveRequestSchema>

export const MessageHeaderSchema = z.object({
  no_persist: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description: 'Whether message should not be persisted (0=persist, 1=no persist)',
      examples: [0],
    })
    .exactOptional(),
  red_dot: z
    .union([z.literal(0), z.literal(1)])
    .meta({ description: 'Whether to show red dot notification (0=no, 1=yes)', examples: [1] })
    .exactOptional(),
  sync_once: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description: 'Whether message should be synced only once (0=no, 1=yes)',
      examples: [0],
    })
    .exactOptional(),
})

export type MessageHeader = z.infer<typeof MessageHeaderSchema>

export const MessageSendRequestSchema = z.object({
  header: MessageHeaderSchema.exactOptional(),
  client_msg_no: z
    .string()
    .meta({ examples: ['client_msg_123'] })
    .exactOptional(),
  stream_no: z
    .string()
    .meta({ examples: ['stream_456'] })
    .exactOptional(),
  from_uid: z
    .string()
    .meta({ examples: ['user123'] })
    .exactOptional(),
  channel_id: z
    .string()
    .meta({ examples: ['group123'] })
    .exactOptional(),
  channel_type: z
    .int()
    .meta({ examples: [2] })
    .exactOptional(),
  expire: z
    .int32()
    .meta({ description: 'Message expiration time in seconds', examples: [0] })
    .exactOptional(),
  subscribers: z
    .array(z.string())
    .meta({ description: 'Specific subscribers to send message to' })
    .exactOptional(),
  payload: z
    .string()
    .meta({ description: 'Base64 encoded message content', examples: ['SGVsbG8gV29ybGQ='] }),
  tag_key: z
    .string()
    .meta({ examples: ['important'] })
    .exactOptional(),
})

export type MessageSendRequest = z.infer<typeof MessageSendRequestSchema>

export const MessageSendResponseSchema = z.object({
  message_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [123456789] })
    .exactOptional(),
  message_seq: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1001] })
    .exactOptional(),
  client_msg_no: z
    .string()
    .meta({ examples: ['client_msg_123'] })
    .exactOptional(),
})

export type MessageSendResponse = z.infer<typeof MessageSendResponseSchema>

export const MessageEventKeyMetaSchema = z.object({
  event_key: z
    .string()
    .meta({ description: 'Event key identifier inside the message.', examples: ['main'] })
    .exactOptional(),
  status: z
    .enum(['open', 'closed', 'error', 'cancelled'])
    .meta({ description: 'Current status of this event key projection.', examples: ['open'] })
    .exactOptional(),
  last_msg_event_seq: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .meta({ description: 'Last msg_event_seq applied to this event key.', examples: [12] })
    .exactOptional(),
  snapshot: z
    .any()
    .nullable()
    .meta({ description: 'Optional merged snapshot payload (present in full summary mode).' })
    .exactOptional(),
  end_reason: z
    .int()
    .meta({ description: 'Terminal reason code for stream-like event types.', examples: [0] })
    .exactOptional(),
  error: z
    .string()
    .meta({ description: 'Terminal error text for stream.error.', examples: [''] })
    .exactOptional(),
})

export type MessageEventKeyMeta = z.infer<typeof MessageEventKeyMetaSchema>

export const MessageEventMetaSchema = z.object({
  has_events: z
    .boolean()
    .meta({ description: 'Whether this message has associated event states.', examples: [true] })
    .exactOptional(),
  event_version: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .meta({
      description: 'Version of event projection (currently equals last_msg_event_seq).',
      examples: [12],
    })
    .exactOptional(),
  last_msg_event_seq: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .meta({ description: 'Largest msg_event_seq among all event keys.', examples: [12] })
    .exactOptional(),
  event_key_count: z
    .int()
    .meta({ description: 'Count of event keys associated with this message.', examples: [2] })
    .exactOptional(),
  open_event_key_count: z
    .int()
    .meta({ description: 'Count of event keys still in open state.', examples: [1] })
    .exactOptional(),
  event_keys: z.array(MessageEventKeyMetaSchema).exactOptional(),
})

export type MessageEventMeta = z.infer<typeof MessageEventMetaSchema>

export const MessageEventSyncHintSchema = z.object({
  client_msg_no: z
    .string()
    .meta({
      description: 'Anchor message client message number.',
      examples: ['550e8400-e29b-41d4-a716-446655440000'],
    })
    .exactOptional(),
  from_msg_event_seq: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .meta({ description: 'Suggested cursor for `/message/eventsync`.', examples: [0] })
    .exactOptional(),
})

export type MessageEventSyncHint = z.infer<typeof MessageEventSyncHintSchema>

export const MessageResponseSchema = z.object({
  header: MessageHeaderSchema.exactOptional(),
  setting: z
    .int()
    .meta({ description: 'Message setting flags.', examples: [0] })
    .exactOptional(),
  message_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [123456789] })
    .exactOptional(),
  message_idstr: z
    .string()
    .meta({ description: 'String representation of message_id.', examples: ['123456789'] })
    .exactOptional(),
  message_seq: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .meta({ examples: [1001] })
    .exactOptional(),
  client_msg_no: z
    .string()
    .meta({ examples: ['client_msg_123'] })
    .exactOptional(),
  end: z
    .int()
    .meta({
      description: 'Legacy stream end flag (1 means stream reached terminal state).',
      examples: [0],
    })
    .exactOptional(),
  end_reason: z
    .int()
    .meta({ description: 'Legacy stream end reason code.', examples: [0] })
    .exactOptional(),
  error: z
    .string()
    .meta({ description: 'Legacy stream error message.', examples: [''] })
    .exactOptional(),
  stream_data: z
    .string()
    .meta({ description: 'Legacy merged stream data from main event_key snapshot.' })
    .exactOptional(),
  event_meta: MessageEventMetaSchema.exactOptional(),
  event_sync_hint: MessageEventSyncHintSchema.exactOptional(),
  from_uid: z
    .string()
    .meta({ examples: ['user123'] })
    .exactOptional(),
  channel_id: z
    .string()
    .meta({ examples: ['group123'] })
    .exactOptional(),
  channel_type: z
    .int()
    .meta({ examples: [2] })
    .exactOptional(),
  topic: z
    .string()
    .meta({ examples: ['topic_1'] })
    .exactOptional(),
  expire: z
    .uint32()
    .meta({ examples: [0] })
    .exactOptional(),
  timestamp: z
    .int32()
    .meta({ examples: [1640995200] })
    .exactOptional(),
  payload: z
    .string()
    .meta({ examples: ['SGVsbG8gV29ybGQ='] })
    .exactOptional(),
})

export type MessageResponse = z.infer<typeof MessageResponseSchema>

export const MessagesSearchRequestSchema = z.object({
  message_ids: z
    .array(
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    )
    .meta({ examples: [[123456789, 123456790, 123456791]] }),
})

export type MessagesSearchRequest = z.infer<typeof MessagesSearchRequestSchema>

export const MessageSearchRequestSchema = z.object({
  message_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [123456789] }),
})

export type MessageSearchRequest = z.infer<typeof MessageSearchRequestSchema>

export const ClearUnreadRequestSchema = z.object({
  uid: z.string().meta({ examples: ['user123'] }),
  channel_id: z.string().meta({ examples: ['group123'] }),
  channel_type: z.int().meta({ examples: [2] }),
})

export type ClearUnreadRequest = z.infer<typeof ClearUnreadRequestSchema>

export const ConversationListRequestSchema = z.object({
  uid: z.string().meta({ description: 'User ID', examples: ['user123'] }),
  cursor: z.string().meta({ description: 'Opaque membership directory cursor' }).exactOptional(),
  limit: z
    .int()
    .min(1)
    .max(200)
    .meta({ description: 'Maximum membership candidates scanned' })
    .exactOptional(),
  completed_coverage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: "Coverage timestamp from the client's last completed directory pass" })
    .exactOptional(),
})

export type ConversationListRequest = z.infer<typeof ConversationListRequestSchema>

export const LegacyConversationSyncRequestSchema = z.object({
  uid: z.string().meta({ description: 'User ID', examples: ['user123'] }),
  version: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Legacy sync version. A positive value resumes from the effective read position when no channel cursor is supplied.',
    })
    .exactOptional(),
  last_msg_seqs: z
    .string()
    .meta({
      description:
        'Legacy per-channel cursors encoded as channel_id:channel_type:last_message_seq entries separated by |.',
      examples: ['group123:2:100|user456:1:20'],
    })
    .exactOptional(),
  msg_count: z
    .int()
    .meta({ description: 'Maximum recent messages returned per conversation.', examples: [20] })
    .exactOptional(),
  only_unread: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description: 'Return unread conversations and channels explicitly present in last_msg_seqs.',
    })
    .exactOptional(),
  exclude_channel_types: z
    .array(z.int())
    .meta({
      description: 'Legacy channel types to exclude unless explicitly present in last_msg_seqs.',
    })
    .exactOptional(),
  page: z
    .int()
    .meta({ description: 'Legacy one-based page number. Zero disables pagination.' })
    .exactOptional(),
  page_size: z
    .int()
    .max(500)
    .meta({
      description:
        'Legacy page size. Values at or below zero default to 100 when page is positive.',
    })
    .exactOptional(),
})

export type LegacyConversationSyncRequest = z.infer<typeof LegacyConversationSyncRequestSchema>

export const ConversationListKeySchema = z.object({
  channel_id: z.string().meta({ examples: ['group123'] }),
  channel_type: z.int().meta({ examples: [2] }),
})

export type ConversationListKey = z.infer<typeof ConversationListKeySchema>

export const ConversationLastMessageSchema = z.object({
  message_id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1001] })
    .exactOptional(),
  message_idstr: z
    .string()
    .meta({ examples: ['1001'] })
    .exactOptional(),
  message_seq: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  from_uid: z
    .string()
    .meta({ examples: ['user123'] })
    .exactOptional(),
  client_msg_no: z.string().exactOptional(),
  server_timestamp_ms: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  payload: z.string().exactOptional(),
})

export type ConversationLastMessage = z.infer<typeof ConversationLastMessageSchema>

export const ConversationListItemSchema = z.intersection(
  ConversationListKeySchema,
  z.object({
    active_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    read_seq: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    deleted_to_seq: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    unread: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    last_message: ConversationLastMessageSchema.nullable().exactOptional(),
  }),
)

export type ConversationListItem = z.infer<typeof ConversationListItemSchema>

export const ConversationListResponseSchema = z.object({
  conversations: z.array(ConversationListItemSchema),
  deletes: z.array(ConversationListKeySchema),
  next_cursor: z.string().exactOptional(),
  done: z.boolean(),
  coverage: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  tombstones_retained_since: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  reset_required: z.boolean(),
})

export type ConversationListResponse = z.infer<typeof ConversationListResponseSchema>

export const LegacyConversationSyncItemSchema = z.object({
  channel_id: z.string(),
  channel_type: z.int(),
  unread: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64()),
  timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Last returned message timestamp in Unix seconds.' }),
  last_msg_seq: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64()),
  last_client_msg_no: z.string(),
  offset_msg_seq: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  readed_to_msg_seq: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64()),
  version: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Last returned message timestamp expressed as Unix nanoseconds.' }),
  recents: z.array(MessageResponseSchema),
})

export type LegacyConversationSyncItem = z.infer<typeof LegacyConversationSyncItemSchema>

export const ConnectionInfoSchema = z.object({
  cid: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [12345] })
    .exactOptional(),
  uid: z
    .string()
    .meta({ examples: ['user123'] })
    .exactOptional(),
  device_id: z
    .string()
    .meta({ examples: ['device_456'] })
    .exactOptional(),
  device_flag: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  uptime: z
    .string()
    .meta({ examples: ['1h30m'] })
    .exactOptional(),
  idle: z
    .string()
    .meta({ examples: ['5m'] })
    .exactOptional(),
  in_msgs: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [100] })
    .exactOptional(),
  out_msgs: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [95] })
    .exactOptional(),
  in_bytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [10240] })
    .exactOptional(),
  out_bytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [9728] })
    .exactOptional(),
})

export type ConnectionInfo = z.infer<typeof ConnectionInfoSchema>

export const ConnzResponseSchema = z.object({
  now: z.iso
    .datetime({ offset: true })
    .meta({ examples: ['2023-01-01T12:00:00Z'] })
    .exactOptional(),
  num_connections: z
    .int()
    .meta({ examples: [1000] })
    .exactOptional(),
  total: z
    .int()
    .meta({ examples: [1000] })
    .exactOptional(),
  offset: z
    .int()
    .meta({ examples: [0] })
    .exactOptional(),
  limit: z
    .int()
    .meta({ examples: [20] })
    .exactOptional(),
  connections: z.array(ConnectionInfoSchema).exactOptional(),
})

export type ConnzResponse = z.infer<typeof ConnzResponseSchema>

export const VarzResponseSchema = z.object({
  server_id: z
    .string()
    .meta({ examples: ['1'] })
    .exactOptional(),
  server_name: z
    .string()
    .meta({ examples: ['WuKongIM'] })
    .exactOptional(),
  version: z
    .string()
    .meta({ examples: ['2.0.0'] })
    .exactOptional(),
  connections: z
    .int()
    .meta({ examples: [1000] })
    .exactOptional(),
  uptime: z
    .string()
    .meta({ examples: ['24h30m'] })
    .exactOptional(),
  cpu: z
    .float32()
    .meta({ examples: [15.5] })
    .exactOptional(),
  mem: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [536870912] })
    .exactOptional(),
  in_msgs: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [10000] })
    .exactOptional(),
  out_msgs: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [9500] })
    .exactOptional(),
  in_bytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1048576] })
    .exactOptional(),
  out_bytes: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [972800] })
    .exactOptional(),
})

export type VarzResponse = z.infer<typeof VarzResponseSchema>

export const LoginRequestSchema = z.object({
  username: z.string().meta({ examples: ['admin'] }),
  password: z.string().meta({ examples: ['password123'] }),
})

export type LoginRequest = z.infer<typeof LoginRequestSchema>

export const LoginResponseSchema = z.object({
  token: z
    .string()
    .meta({ examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'] })
    .exactOptional(),
  expire: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1640995200] })
    .exactOptional(),
})

export type LoginResponse = z.infer<typeof LoginResponseSchema>

export const BlacklistRequestSchema = z
  .object({
    channel_id: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description: 'Channel ID. Cannot be empty or contain special characters.',
        examples: ['group123'],
      }),
    channel_type: z
      .int()
      .min(1)
      .max(255)
      .meta({ description: 'Channel type. Cannot be 0. (1=person, 2=group, etc.)', examples: [2] }),
    uids: z
      .array(z.string())
      .meta({
        description:
          'List of user IDs to add/remove from blacklist. Required for add/remove operations, optional for set operation.',
        examples: [['user1', 'user2', 'user3']],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request to manage channel blacklist. For blacklist_set operation, uids can be empty to clear the entire blacklist.',
    examples: [
      { channel_id: 'group123', channel_type: 2, uids: ['user1', 'user2'] },
      { channel_id: 'group123', channel_type: 2, uids: ['user1', 'user2', 'user3'] },
      { channel_id: 'group123', channel_type: 2, uids: [] },
    ],
  })

export type BlacklistRequest = z.infer<typeof BlacklistRequestSchema>

export const WhitelistRequestSchema = z
  .object({
    channel_id: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description: 'Channel ID. Cannot be empty or contain special characters.',
        examples: ['group123'],
      }),
    channel_type: z
      .int()
      .min(1)
      .max(255)
      .meta({ description: 'Channel type. Cannot be 0. (1=person, 2=group, etc.)', examples: [2] }),
    uids: z
      .array(z.string())
      .meta({
        description:
          'List of user IDs to add/remove from whitelist. Required for add/remove operations, optional for set operation.',
        examples: [['user1', 'user2', 'user3']],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Request to manage channel whitelist. For whitelist_set operation, uids can be empty to clear the entire whitelist.',
    examples: [
      { channel_id: 'group123', channel_type: 2, uids: ['user1', 'user2'] },
      { channel_id: 'group123', channel_type: 2, uids: ['user1', 'user2', 'user3'] },
      { channel_id: 'group123', channel_type: 2, uids: [] },
    ],
  })

export type WhitelistRequest = z.infer<typeof WhitelistRequestSchema>

export const MigrateResultResponseSchema = z.object({
  status: z
    .enum(['running', 'completed', 'migrated'])
    .meta({ examples: ['completed'] })
    .exactOptional(),
  step: z
    .string()
    .meta({ examples: ['message'] })
    .exactOptional(),
  last_err: z
    .string()
    .nullable()
    .meta({ examples: [null] })
    .exactOptional(),
  try_count: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
})

export type MigrateResultResponse = z.infer<typeof MigrateResultResponseSchema>

export const ChannelMessageSyncRequestSchema = z.object({
  login_uid: z.string().meta({ description: 'Current logged in user ID', examples: ['user123'] }),
  channel_id: z.string().meta({ description: 'Channel ID', examples: ['channel456'] }),
  channel_type: z
    .union([z.literal(1), z.literal(2)])
    .meta({ description: 'Channel type (1=person, 2=group)' }),
  start_message_seq: z
    .int()
    .meta({ description: 'Start message sequence (inclusive)', examples: [100] })
    .exactOptional(),
  end_message_seq: z
    .int()
    .meta({ description: 'End message sequence (exclusive)', examples: [200] })
    .exactOptional(),
  limit: z
    .int()
    .max(10000)
    .meta({ description: 'Maximum number of messages to return', examples: [50] })
    .exactOptional(),
  pull_mode: z
    .union([z.literal(0), z.literal(1)])
    .meta({ description: 'Pull mode (0=down, 1=up)' })
    .exactOptional(),
  event_summary_mode: z
    .enum(['basic', 'full'])
    .default('full')
    .meta({
      description:
        'Event summary mode for stream messages (`basic` or `full`). `full` includes snapshot payload.',
      examples: ['full'],
    })
    .exactOptional(),
})

export type ChannelMessageSyncRequest = z.infer<typeof ChannelMessageSyncRequestSchema>

export const ChannelMessageSyncResponseSchema = z.object({
  start_message_seq: z
    .int()
    .meta({ description: 'Start message sequence', examples: [100] })
    .exactOptional(),
  end_message_seq: z
    .int()
    .meta({ description: 'End message sequence', examples: [200] })
    .exactOptional(),
  more: z
    .union([z.literal(0), z.literal(1)])
    .meta({ description: 'Whether there are more messages (1=yes, 0=no)' })
    .exactOptional(),
  messages: z.array(MessageResponseSchema).exactOptional(),
})

export type ChannelMessageSyncResponse = z.infer<typeof ChannelMessageSyncResponseSchema>

export const TagResponseSchema = z.object({
  tag: z
    .string()
    .meta({ description: 'Tag name', examples: ['important'] })
    .exactOptional(),
  count: z
    .int()
    .meta({ description: 'Number of items with this tag', examples: [42] })
    .exactOptional(),
})

export type TagResponse = z.infer<typeof TagResponseSchema>

export const TagRemoveRequestSchema = z.object({
  tag: z.string().meta({ description: 'Tag name to remove', examples: ['obsolete'] }),
})

export type TagRemoveRequest = z.infer<typeof TagRemoveRequestSchema>

export const ManagerLoginRequestSchema = z.object({
  username: z.string().meta({ description: 'Manager username', examples: ['admin'] }),
  password: z.string().meta({ description: 'Manager password', examples: ['password123'] }),
})

export type ManagerLoginRequest = z.infer<typeof ManagerLoginRequestSchema>

export const ManagerLoginResponseSchema = z.object({
  token: z
    .string()
    .meta({
      description: 'Authentication token',
      examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'],
    })
    .exactOptional(),
  expires_in: z
    .int()
    .meta({ description: 'Token expiration time in seconds', examples: [3600] })
    .exactOptional(),
})

export type ManagerLoginResponse = z.infer<typeof ManagerLoginResponseSchema>

export const SystemSettingsResponseSchema = z.object({
  logger: z
    .object({
      trace_on: z
        .union([z.literal(0), z.literal(1)])
        .meta({ description: 'Whether tracing is enabled (1=yes, 0=no)' })
        .exactOptional(),
      loki_on: z
        .union([z.literal(0), z.literal(1)])
        .meta({ description: 'Whether Loki logging is enabled (1=yes, 0=no)' })
        .exactOptional(),
    })
    .exactOptional(),
  prometheus_on: z
    .union([z.literal(0), z.literal(1)])
    .meta({ description: 'Whether Prometheus metrics are enabled (1=yes, 0=no)' })
    .exactOptional(),
  stress_on: z
    .union([z.literal(0), z.literal(1)])
    .meta({ description: 'Whether stress testing is enabled (1=yes, 0=no)' })
    .exactOptional(),
})

export type SystemSettingsResponse = z.infer<typeof SystemSettingsResponseSchema>

export const MessageSyncRequestSchema = z.object({
  uid: z.string().meta({ description: 'User ID', examples: ['user123'] }),
  message_seq: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .meta({
      description: "Client's maximum message sequence number for incremental sync",
      examples: [12345],
    })
    .exactOptional(),
  limit: z
    .int()
    .default(200)
    .meta({ description: 'Maximum number of messages to sync', examples: [200] })
    .exactOptional(),
})

export type MessageSyncRequest = z.infer<typeof MessageSyncRequestSchema>

export const MessageSyncAckRequestSchema = z.object({
  uid: z.string().meta({ description: 'User ID', examples: ['user123'] }),
  last_message_seq: z
    .int()
    .meta({ description: 'Last message sequence number acknowledged', examples: [12345] }),
})

export type MessageSyncAckRequest = z.infer<typeof MessageSyncAckRequestSchema>

export const SetUnreadRequestSchema = z.object({
  uid: z.string().meta({ description: 'User ID', examples: ['user123'] }),
  channel_id: z.string().meta({ description: 'Channel ID', examples: ['channel456'] }),
  channel_type: z
    .union([z.literal(1), z.literal(2)])
    .meta({ description: 'Channel type (1=person, 2=group)' }),
  unread: z
    .int()
    .meta({
      description: 'Maximum unread count; the stored read_seq never moves backward',
      examples: [5],
    }),
})

export type SetUnreadRequest = z.infer<typeof SetUnreadRequestSchema>

export const DeleteConversationRequestSchema = z.object({
  uid: z.string().meta({ description: 'User ID', examples: ['user123'] }),
  channel_id: z.string().meta({ description: 'Channel ID', examples: ['channel456'] }),
  channel_type: z
    .union([z.literal(1), z.literal(2)])
    .meta({ description: 'Channel type (1=person, 2=group)' }),
})

export type DeleteConversationRequest = z.infer<typeof DeleteConversationRequestSchema>

export const ChannelResponseSchema = z.object({
  channel_id: z
    .string()
    .meta({ description: 'Channel ID', examples: ['channel456'] })
    .exactOptional(),
  channel_type: z
    .int()
    .meta({ description: 'Channel type', examples: [2] })
    .exactOptional(),
  large: z
    .union([z.literal(0), z.literal(1)])
    .meta({ description: 'Whether channel is large (1=yes, 0=no)' })
    .exactOptional(),
  ban: z
    .union([z.literal(0), z.literal(1)])
    .meta({ description: 'Whether channel is banned (1=yes, 0=no)' })
    .exactOptional(),
  disband: z
    .union([z.literal(0), z.literal(1)])
    .meta({ description: 'Whether channel is disbanded (1=yes, 0=no)' })
    .exactOptional(),
})

export type ChannelResponse = z.infer<typeof ChannelResponseSchema>

export const TmpChannelSubscriberSetRequestSchema = z
  .object({
    channel_id: z
      .string()
      .min(1)
      .max(64)
      .meta({
        description: 'Temporary channel ID. Cannot contain special characters.',
        examples: ['tmp_channel_123'],
      }),
    uids: z
      .array(z.string())
      .min(1)
      .meta({
        description: 'List of user IDs to set as subscribers for the temporary channel',
        examples: [['user1', 'user2', 'user3']],
      }),
  })
  .meta({
    description:
      'Request to set subscribers for a temporary channel. Used for internal cluster communication.',
  })

export type TmpChannelSubscriberSetRequest = z.infer<typeof TmpChannelSubscriberSetRequestSchema>

export const UpdatePluginNoRequestSchema = z.object({
  uid: z.string().meta({ description: 'User ID', examples: ['user123'] }),
  plugin_no: z.string().meta({ description: 'Plugin number', examples: ['plugin_001'] }),
})

export type UpdatePluginNoRequest = z.infer<typeof UpdatePluginNoRequestSchema>

export const EventAppendRequestSchema = z
  .object({
    channel_id: z
      .string()
      .meta({
        description: "Channel ID. For person-to-person channels, this is the peer's UID.",
        examples: ['user_002'],
      }),
    channel_type: z
      .int()
      .meta({ description: 'Channel type. 1 = person-to-person, 2 = group.', examples: [1] }),
    from_uid: z
      .string()
      .meta({
        description:
          'Sender UID. Auto-filled from cache if the anchor message was sent with `is_stream: 1` on the same node. Defaults to system UID if both cache miss and omitted.',
        examples: ['user_001'],
      })
      .exactOptional(),
    message_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Message ID of the anchor message, used for online push correlation. Auto-filled from cache if the anchor message was sent with `is_stream: 1` on the same node.',
        examples: [123456789],
      })
      .exactOptional(),
    client_msg_no: z
      .string()
      .meta({
        description: 'Client message number of the anchor message. The message must already exist.',
        examples: ['550e8400-e29b-41d4-a716-446655440000'],
      }),
    event_id: z
      .string()
      .meta({
        description:
          'Unique event identifier. Used for idempotency on persisted events (terminal events like stream.close / stream.error / stream.cancel).',
        examples: ['evt_abc123'],
      }),
    event_type: z
      .string()
      .meta({
        description:
          'Event type. Case-insensitive. `stream.delta` uses in-memory fast path; other event types are persisted.',
        examples: ['stream.delta'],
      }),
    event_key: z
      .string()
      .default('main')
      .meta({
        description:
          'Event key for partitioning multiple event lanes within the same message. Defaults to `main`.',
        examples: ['main'],
      })
      .exactOptional(),
    visibility: z
      .enum(['public', 'private', 'restricted'])
      .meta({ description: 'Event visibility.', examples: ['public'] })
      .exactOptional(),
    occurred_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Event timestamp in milliseconds since epoch. Auto-filled with current time if omitted.',
        examples: [1709827200000],
      })
      .exactOptional(),
    payload: z
      .object({})
      .meta({
        description:
          'Event payload. Structure depends on event_type. For text deltas: `{"kind":"text","delta":"..."}`. For close: `{"end_reason":0}`. For error: `{"error":"..."}`. For non-text deltas: any JSON object.',
        examples: [{ kind: 'text', delta: 'Hello' }],
      })
      .exactOptional(),
    headers: z
      .record(z.string(), z.string())
      .meta({ description: 'Optional key-value headers attached to the event.' })
      .exactOptional(),
  })
  .meta({ description: "Append an event to a message's event stream." })

export type EventAppendRequest = z.infer<typeof EventAppendRequestSchema>

export const EventAppendResponseSchema = z.object({
  client_msg_no: z
    .string()
    .meta({
      description: 'Client message number.',
      examples: ['550e8400-e29b-41d4-a716-446655440000'],
    })
    .exactOptional(),
  event_key: z
    .string()
    .meta({ description: 'Normalized event key (e.g. empty -> `main`).', examples: ['main'] })
    .exactOptional(),
  event_id: z
    .string()
    .meta({ description: 'Event ID echoed back.', examples: ['evt_abc123'] })
    .exactOptional(),
  msg_event_seq: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .meta({
      description:
        'Message-level event sequence number. For delta events (cache path), this is the last persisted seq. For persisted events, this is the newly allocated seq.',
      examples: [5],
    })
    .exactOptional(),
  stream_status: z
    .enum(['open', 'closed', 'error', 'cancelled'])
    .meta({
      description: 'Current event-key status after applying this event.',
      examples: ['open'],
    })
    .exactOptional(),
  channel_id: z
    .string()
    .meta({ description: 'Channel ID (original, not fakeChannelID).', examples: ['user_002'] })
    .exactOptional(),
  channel_type: z
    .int()
    .meta({ description: 'Channel type.', examples: [1] })
    .exactOptional(),
  from_uid: z
    .string()
    .meta({ description: 'Sender UID.', examples: ['user_001'] })
    .exactOptional(),
})

export type EventAppendResponse = z.infer<typeof EventAppendResponseSchema>

export const EventSyncRequestSchema = z
  .object({
    channel_id: z.string().meta({ description: 'Channel ID.', examples: ['user_002'] }),
    channel_type: z
      .int()
      .meta({ description: 'Channel type. 1 = person, 2 = group.', examples: [1] }),
    from_uid: z
      .string()
      .meta({
        description:
          'Sender UID. Required for person-to-person channels to compute the internal channel ID.',
        examples: ['user_001'],
      })
      .exactOptional(),
    client_msg_no: z
      .string()
      .meta({
        description: 'Client message number to sync events for.',
        examples: ['550e8400-e29b-41d4-a716-446655440000'],
      }),
    event_key: z
      .string()
      .meta({
        description:
          'Optional event_key filter. If set, only projected state for this event key is returned.',
        examples: ['main'],
      })
      .exactOptional(),
    from_msg_event_seq: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .default(0n)
      .meta({
        description:
          'Cursor: only return events with `msg_event_seq > from_msg_event_seq`. Use 0 to fetch from the beginning.',
        examples: [0],
      })
      .exactOptional(),
    limit: z
      .int()
      .max(2000)
      .default(200)
      .meta({
        description: 'Maximum number of events to return. Default 200, max 2000.',
        examples: [50],
      })
      .exactOptional(),
    include_private: z
      .int()
      .default(0)
      .meta({
        description:
          'Set to 1 to include events with `private` or `restricted` visibility. Default 0 (exclude).',
        examples: [0],
      })
      .exactOptional(),
  })
  .meta({ description: 'Sync events for a specific message.' })

export type EventSyncRequest = z.infer<typeof EventSyncRequestSchema>

export const EventSyncItemSchema = z
  .object({
    msg_event_seq: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .meta({ description: 'Event sequence number.', examples: [3] })
      .exactOptional(),
    event_id: z
      .string()
      .meta({ description: 'Last event ID applied to this event key.', examples: ['evt_close_1'] })
      .exactOptional(),
    event_key: z
      .string()
      .meta({ description: 'Event key identifier.', examples: ['main'] })
      .exactOptional(),
    event_type: z
      .string()
      .meta({
        description: 'Last event type applied to this event key.',
        examples: ['stream.close'],
      })
      .exactOptional(),
    visibility: z
      .string()
      .meta({ description: 'Visibility of the last event.', examples: ['public'] })
      .exactOptional(),
    occurred_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Timestamp of the last event in milliseconds.',
        examples: [1709827200000],
      })
      .exactOptional(),
    payload: z
      .object({})
      .meta({
        description:
          'Projected payload/snapshot. For text streams, typically `{"kind":"text","text":"..."}`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Projected event state built from stored message-event state, not the raw append log.',
  })

export type EventSyncItem = z.infer<typeof EventSyncItemSchema>

export const EventSyncResponseSchema = z.object({
  client_msg_no: z
    .string()
    .meta({
      description: 'Echoed client message number.',
      examples: ['550e8400-e29b-41d4-a716-446655440000'],
    })
    .exactOptional(),
  from_msg_event_seq: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .meta({ description: 'The cursor that was passed in the request.', examples: [0] })
    .exactOptional(),
  next_msg_event_seq: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.uint64())
    .meta({
      description:
        'Cursor for the next page. Pass this as `from_msg_event_seq` in the next request.',
      examples: [5],
    })
    .exactOptional(),
  more: z
    .int()
    .meta({
      description: '1 if there are more events beyond this page, 0 otherwise.',
      examples: [0],
    })
    .exactOptional(),
  filtered_by_event_key: z
    .string()
    .meta({
      description: 'The event_key filter applied, empty string if no filter.',
      examples: [''],
    })
    .exactOptional(),
  events: z
    .array(EventSyncItemSchema)
    .meta({ description: 'List of projected event states, ordered by msg_event_seq ascending.' })
    .exactOptional(),
})

export type EventSyncResponse = z.infer<typeof EventSyncResponseSchema>

export const ErrorResponseSchema = z.object({
  error: z
    .string()
    .meta({ description: 'Error message', examples: ['Invalid request'] })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'Detailed error description',
      examples: ['The provided parameters are invalid'],
    })
    .exactOptional(),
})

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const getHealthHandler = defineHandler({
  response: z.object({
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
  }),
})

export const getMigrateResultHandler = defineHandler({
  response: z.object({
    status: z.string().meta({ description: 'Migration status' }).exactOptional(),
    message: z.string().meta({ description: 'Migration message' }).exactOptional(),
  }),
})

export const getDocsHandler = defineHandler({})

export const getDocsOpenapiJsonHandler = defineHandler({ response: z.object({}) })

export const getDocsHealthHandler = defineHandler({
  response: z.object({
    status: z
      .string()
      .meta({ examples: ['ok'] })
      .exactOptional(),
    service: z
      .string()
      .meta({ examples: ['docs'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ examples: ['WuKongIM API Documentation Service'] })
      .exactOptional(),
    endpoints: z
      .object({
        swagger_ui: z
          .string()
          .meta({ examples: ['/docs'] })
          .exactOptional(),
        openapi_spec: z
          .string()
          .meta({ examples: ['/docs/openapi.json'] })
          .exactOptional(),
        health_check: z
          .string()
          .meta({ examples: ['/docs/health'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getRouteHandler = defineHandler({
  query: z.object({
    intranet: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1)]),
      )
      .default(0)
      .exactOptional(),
  }),
  response: IMAddressResponseSchema,
})

export const postRouteBatchHandler = defineHandler({
  query: z.object({
    intranet: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1)]),
      )
      .default(0)
      .exactOptional(),
  }),
  json: z.array(z.string()).meta({ examples: [['user1', 'user2', 'user3']] }),
  response: z.array(BatchIMAddressResponseSchema),
})

export const postUserTokenHandler = defineHandler({
  json: UpdateTokenRequestSchema,
  response: SuccessResponseSchema,
})

export const postUserDeviceQuitHandler = defineHandler({
  json: DeviceQuitRequestSchema,
  response: SuccessResponseSchema,
})

export const postUserOnlinestatusHandler = defineHandler({
  json: z.array(z.string()).meta({ examples: [['user1', 'user2', 'user3']] }),
  response: z.array(OnlineStatusResponseSchema),
})

export const getUserSystemuidsHandler = defineHandler({
  response: z.array(z.string()).meta({ examples: [['system', 'admin', 'bot']] }),
})

export const postUserSystemuidsAddHandler = defineHandler({
  json: SystemUidsRequestSchema,
  response: SuccessResponseSchema,
})

export const postUserSystemuidsRemoveHandler = defineHandler({
  json: SystemUidsRequestSchema,
  response: SuccessResponseSchema,
})

export const postUserSystemuidsAddToCacheHandler = defineHandler({
  json: SystemUidsRequestSchema,
  response: SuccessResponseSchema,
})

export const postUserSystemuidsRemoveFromCacheHandler = defineHandler({
  json: SystemUidsRequestSchema,
  response: SuccessResponseSchema,
})

export const postUserUpdatePluginNoHandler = defineHandler({
  json: UpdatePluginNoRequestSchema,
  response: SuccessResponseSchema,
})

export const postConnRemoveHandler = defineHandler({
  json: ConnectionRequestSchema,
  response: SuccessResponseSchema,
})

export const postConnKickHandler = defineHandler({
  json: ConnectionRequestSchema,
  response: SuccessResponseSchema,
})

export const postChannelHandler = defineHandler({
  json: ChannelCreateRequestSchema,
  response: SuccessResponseSchema,
})

export const postChannelInfoHandler = defineHandler({
  json: ChannelInfoRequestSchema,
  response: SuccessResponseSchema,
})

export const postChannelDeleteHandler = defineHandler({
  json: ChannelDeleteRequestSchema,
  response: SuccessResponseSchema,
})

export const postChannelSubscriberAddHandler = defineHandler({
  json: SubscriberAddRequestSchema,
  response: SuccessResponseSchema,
})

export const postChannelSubscriberRemoveHandler = defineHandler({
  json: SubscriberRemoveRequestSchema,
  response: SuccessResponseSchema,
})

export const postChannelSubscriberRemoveAllHandler = defineHandler({
  json: ChannelRequestSchema,
  response: SuccessResponseSchema,
})

export const postChannelMessagesyncHandler = defineHandler({
  json: ChannelMessageSyncRequestSchema,
  response: ChannelMessageSyncResponseSchema,
})

export const getChannelMaxMessageSeqHandler = defineHandler({
  query: z.object({
    channel_id: z.string(),
    channel_type: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.union([z.literal(1), z.literal(2)]),
    ),
  }),
  response: z.object({
    message_seq: z
      .int()
      .meta({ description: 'Maximum message sequence number', examples: [12345] })
      .exactOptional(),
  }),
})

export const getChannelLastMessageHandler = defineHandler({
  query: z.object({
    channel_id: z.string(),
    channel_type: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.union([z.literal(1), z.literal(2)]),
    ),
    login_uid: z.string().exactOptional(),
  }),
  response: MessageResponseSchema,
})

export const postChannelBlacklistAddHandler = defineHandler({
  json: BlacklistRequestSchema,
  response: SuccessResponseSchema,
})

export const postChannelBlacklistSetHandler = defineHandler({
  json: BlacklistRequestSchema,
  response: SuccessResponseSchema,
})

export const postChannelBlacklistRemoveHandler = defineHandler({
  json: BlacklistRequestSchema,
  response: SuccessResponseSchema,
})

export const postChannelBlacklistRemoveAllHandler = defineHandler({
  json: ChannelRequestSchema,
  response: SuccessResponseSchema,
})

export const postChannelWhitelistAddHandler = defineHandler({
  json: WhitelistRequestSchema,
  response: SuccessResponseSchema,
})

export const postChannelWhitelistSetHandler = defineHandler({
  json: WhitelistRequestSchema,
  response: SuccessResponseSchema,
})

export const postChannelWhitelistRemoveHandler = defineHandler({
  json: WhitelistRequestSchema,
  response: SuccessResponseSchema,
})

export const postChannelWhitelistRemoveAllHandler = defineHandler({
  json: ChannelRequestSchema,
  response: SuccessResponseSchema,
})

export const getChannelWhitelistHandler = defineHandler({
  query: z.object({
    channel_id: z.string(),
    channel_type: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(z.string()),
})

export const postTmpchannelSubscriberSetHandler = defineHandler({
  json: TmpChannelSubscriberSetRequestSchema,
  response: SuccessResponseSchema,
})

export const postMessageSendHandler = defineHandler({
  json: MessageSendRequestSchema,
  response: MessageSendResponseSchema,
})

export const postMessageSendbatchHandler = defineHandler({
  json: z.array(MessageSendRequestSchema),
  response: z.array(MessageSendResponseSchema),
})

export const postMessageSyncHandler = defineHandler({
  json: MessageSyncRequestSchema,
  response: z.array(MessageResponseSchema),
})

export const postMessageSyncackHandler = defineHandler({
  json: MessageSyncAckRequestSchema,
  response: SuccessResponseSchema,
})

export const postMessageHandler = defineHandler({
  json: MessageSearchRequestSchema,
  response: MessageResponseSchema,
})

export const postMessageEventHandler = defineHandler({
  json: EventAppendRequestSchema,
  response: z.object({
    status: z
      .int()
      .meta({ examples: [200] })
      .exactOptional(),
    data: EventAppendResponseSchema.exactOptional(),
  }),
})

export const postMessageEventsyncHandler = defineHandler({
  json: EventSyncRequestSchema,
  response: z.object({
    status: z
      .int()
      .meta({ examples: [200] })
      .exactOptional(),
    data: EventSyncResponseSchema.exactOptional(),
  }),
})

export const postMessagesHandler = defineHandler({
  json: MessagesSearchRequestSchema,
  response: z.array(MessageResponseSchema),
})

export const postConversationsClearUnreadHandler = defineHandler({
  json: ClearUnreadRequestSchema,
  response: SuccessResponseSchema,
})

export const postConversationsSetUnreadHandler = defineHandler({
  json: SetUnreadRequestSchema,
  response: SuccessResponseSchema,
})

export const postConversationsDeleteHandler = defineHandler({
  json: DeleteConversationRequestSchema,
  response: SuccessResponseSchema,
})

export const postConversationsActivateHandler = defineHandler({
  json: DeleteConversationRequestSchema,
  response: SuccessResponseSchema,
})

export const postConversationListHandler = defineHandler({
  json: ConversationListRequestSchema,
  response: ConversationListResponseSchema,
})

export const postConversationSyncHandler = defineHandler({
  json: LegacyConversationSyncRequestSchema,
  response: z.array(LegacyConversationSyncItemSchema),
})

export const getConnzHandler = defineHandler({
  query: z.object({
    sort: z
      .enum(['in_msgs', 'out_msgs', 'in_bytes', 'out_bytes'])
      .default('in_msgs')
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
    uid: z.string().exactOptional(),
    node_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: ConnzResponseSchema,
})

export const getVarzHandler = defineHandler({
  query: z.object({
    show: z.literal('conn').exactOptional(),
    conn_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(20)
      .exactOptional(),
    node_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: VarzResponseSchema,
})

export const getVarzSettingHandler = defineHandler({ response: SystemSettingsResponseSchema })

export const getTagHandler = defineHandler({
  query: z.object({ tag: z.string() }),
  response: TagResponseSchema,
})

export const postTagRemoveHandler = defineHandler({
  json: TagRemoveRequestSchema,
  response: SuccessResponseSchema,
})

export const getTagsHandler = defineHandler({ response: z.array(TagResponseSchema) })

export const postManagerLoginHandler = defineHandler({
  json: ManagerLoginRequestSchema,
  response: ManagerLoginResponseSchema,
})
