import { t } from 'elysia'

export const IMAddressResponseSchema = t.Object({
  tcp_addr: t.Optional(t.String({ example: '127.0.0.1:5100' })),
  ws_addr: t.Optional(t.String({ example: 'ws://127.0.0.1:5200' })),
  wss_addr: t.Optional(t.String({ example: 'wss://127.0.0.1:5300' })),
})

export const BatchIMAddressResponseSchema = t.Object({
  uids: t.Optional(t.Array(t.String())),
  tcp_addr: t.Optional(t.String({ example: '127.0.0.1:5100' })),
  ws_addr: t.Optional(t.String({ example: 'ws://127.0.0.1:5200' })),
  wss_addr: t.Optional(t.String({ example: 'wss://127.0.0.1:5300' })),
})

export const UpdateTokenRequestSchema = t.Object({
  uid: t.String({ example: 'user123' }),
  token: t.String({ example: 'new_auth_token_here' }),
  device_flag: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  device_level: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
})

export const DeviceQuitRequestSchema = t.Object({
  uid: t.String({ example: 'user123' }),
  device_flag: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
})

export const OnlineStatusResponseSchema = t.Object({
  uid: t.Optional(t.String({ example: 'user123' })),
  online: t.Optional(t.UnionEnum([0, 1], { example: 1, default: undefined })),
  device_flag: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
})

export const SystemUidsRequestSchema = t.Object({
  uids: t.Array(t.String(), { example: ['system', 'admin', 'bot'] }),
})

export const SuccessResponseSchema = t.Object({ status: t.Optional(t.String({ example: 'ok' })) })

export const ConnectionRequestSchema = t.Object({
  uid: t.String({ example: 'user123' }),
  conn_id: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 12345 }),
  node_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 })),
  op_node_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 })),
})

export const ChannelCreateRequestSchema = t.Object(
  {
    channel_id: t.String({
      minLength: 1,
      maxLength: 64,
      example: 'group123',
      description: 'Channel ID. Cannot be empty or contain special characters.',
    }),
    channel_type: t.Integer({
      format: 'uint8',
      minimum: 1,
      maximum: 255,
      example: 2,
      description: 'Channel type. Cannot be 0. (1=person, 2=group, etc.)',
    }),
    large: t.Optional(
      t.UnionEnum([0, 1], {
        example: 0,
        description:
          "Whether it's a large group (0=no, 1=yes). Large groups have different performance characteristics.",
        default: undefined,
      }),
    ),
    ban: t.Optional(
      t.UnionEnum([0, 1], {
        example: 0,
        description:
          'Whether the channel is banned (0=no, 1=yes). Banned channels prevent all users from sending/receiving messages except system accounts.',
        default: undefined,
      }),
    ),
    disband: t.Optional(
      t.UnionEnum([0, 1], {
        example: 0,
        description:
          'Whether the channel is disbanded (0=no, 1=yes). Disbanded channels are marked as deleted.',
        default: undefined,
      }),
    ),
    send_ban: t.Optional(
      t.UnionEnum([0, 1], {
        example: 0,
        description:
          'Whether sending messages is banned (0=no, 1=yes). When enabled, all members cannot send messages but can receive them. For person channels, the user can receive but not send messages.',
        default: undefined,
      }),
    ),
    allow_stranger: t.Optional(
      t.UnionEnum([0, 1], {
        example: 0,
        description:
          'Whether to allow strangers to send messages (0=no, 1=yes). Currently only supported for person channels. When enabled, strangers can send messages to the user.',
        default: undefined,
      }),
    ),
    reset: t.Optional(
      t.UnionEnum([0, 1], {
        example: 0,
        description:
          'Whether to reset subscribers (0=no, 1=yes). When enabled, all existing subscribers will be removed before adding new ones.',
        default: undefined,
      }),
    ),
    subscribers: t.Optional(
      t.Array(t.String(), {
        example: ['user1', 'user2', 'user3'],
        description:
          'List of initial subscriber user IDs. Not supported for person channels (channel_type=1).',
      }),
    ),
  },
  {
    examples: {
      create_group: {
        summary: 'Create a group channel',
        value: {
          channel_id: 'group123',
          channel_type: 2,
          large: 0,
          ban: 0,
          send_ban: 0,
          subscribers: ['user1', 'user2', 'user3'],
        },
      },
      create_person_channel: {
        summary: 'Create a person channel',
        value: { channel_id: 'user123', channel_type: 1, allow_stranger: 1, send_ban: 0 },
      },
      reset_subscribers: {
        summary: 'Reset channel subscribers',
        value: {
          channel_id: 'group123',
          channel_type: 2,
          reset: 1,
          subscribers: ['new_user1', 'new_user2'],
        },
      },
    },
    description:
      'Request to create or update a channel with its basic information and initial subscribers.',
  },
)

export const ChannelInfoRequestSchema = t.Object(
  {
    channel_id: t.String({
      minLength: 1,
      maxLength: 64,
      example: 'group123',
      description: 'Channel ID. Cannot be empty.',
    }),
    channel_type: t.Integer({
      format: 'uint8',
      minimum: 1,
      maximum: 255,
      example: 2,
      description: 'Channel type. Cannot be 0. (1=person, 2=group, etc.)',
    }),
    large: t.Optional(
      t.UnionEnum([0, 1], {
        example: 0,
        description: "Whether it's a large group (0=no, 1=yes)",
        default: undefined,
      }),
    ),
    ban: t.Optional(
      t.UnionEnum([0, 1], {
        example: 0,
        description: 'Whether the channel is banned (0=no, 1=yes)',
        default: undefined,
      }),
    ),
    disband: t.Optional(
      t.UnionEnum([0, 1], {
        example: 0,
        description: 'Whether the channel is disbanded (0=no, 1=yes)',
        default: undefined,
      }),
    ),
    send_ban: t.Optional(
      t.UnionEnum([0, 1], {
        example: 0,
        description: 'Whether sending messages is banned (0=no, 1=yes)',
        default: undefined,
      }),
    ),
    allow_stranger: t.Optional(
      t.UnionEnum([0, 1], {
        example: 0,
        description:
          'Whether to allow strangers to send messages (0=no, 1=yes). Only supported for person channels.',
        default: undefined,
      }),
    ),
  },
  {
    examples: {
      update_group_info: {
        summary: 'Update group channel info',
        value: { channel_id: 'group123', channel_type: 2, large: 1, ban: 0, send_ban: 0 },
      },
      update_person_info: {
        summary: 'Update person channel info',
        value: { channel_id: 'user123', channel_type: 1, allow_stranger: 1, send_ban: 0 },
      },
    },
    description:
      'Request to update or add channel basic information without affecting subscribers.',
  },
)

export const ChannelRequestSchema = t.Object(
  {
    channel_id: t.String({
      minLength: 1,
      maxLength: 64,
      example: 'group123',
      description: 'Channel ID. Cannot be empty.',
    }),
    channel_type: t.Integer({
      format: 'uint8',
      minimum: 1,
      maximum: 255,
      example: 2,
      description: 'Channel type (1=person, 2=group, etc.)',
    }),
  },
  { description: 'Generic channel request containing only channel_id and channel_type.' },
)

export const ChannelDeleteRequestSchema = t.Object(
  {
    channel_id: t.String({
      minLength: 1,
      maxLength: 64,
      example: 'group123',
      description: 'Channel ID to delete. Cannot be empty.',
    }),
    channel_type: t.Integer({
      format: 'uint8',
      minimum: 2,
      maximum: 255,
      example: 2,
      description: 'Channel type. Cannot be 1 (person channel). (2=group, etc.)',
    }),
  },
  {
    description:
      'Request to delete a channel. This will disband the channel and clear all messages. Not supported for person channels.',
  },
)

export const SubscriberAddRequestSchema = t.Object(
  {
    channel_id: t.String({
      minLength: 1,
      maxLength: 64,
      example: 'group123',
      description: 'Channel ID. Cannot be empty or contain special characters.',
    }),
    channel_type: t.Integer({
      format: 'uint8',
      minimum: 0,
      maximum: 255,
      example: 2,
      description: 'Channel type. Defaults to 2 (group) if 0. Cannot be 1 (person channel).',
    }),
    reset: t.Optional(
      t.UnionEnum([0, 1], {
        example: 0,
        description:
          'Whether to reset existing subscribers (0=no, 1=yes). When enabled, all existing subscribers will be removed before adding new ones.',
        default: undefined,
      }),
    ),
    temp_subscriber: t.Optional(
      t.UnionEnum([0, 1], {
        example: 0,
        description:
          'Whether these are temporary subscribers (0=no, 1=yes). Temporary subscribers are no longer supported in new versions.',
        default: undefined,
      }),
    ),
    subscribers: t.Array(t.String(), {
      minItems: 1,
      example: ['user1', 'user2', 'user3'],
      description: 'List of user IDs to add as subscribers. Cannot be empty.',
    }),
  },
  {
    examples: {
      add_subscribers: {
        summary: 'Add subscribers to existing channel',
        value: {
          channel_id: 'group123',
          channel_type: 2,
          reset: 0,
          subscribers: ['user4', 'user5'],
        },
      },
      reset_subscribers: {
        summary: 'Reset all subscribers',
        value: {
          channel_id: 'group123',
          channel_type: 2,
          reset: 1,
          subscribers: ['user1', 'user2', 'user3'],
        },
      },
    },
    description:
      "Request to add subscribers to a channel. Not supported for person channels. Will create the channel if it doesn't exist.",
  },
)

export const SubscriberRemoveRequestSchema = t.Object(
  {
    channel_id: t.String({
      minLength: 1,
      maxLength: 64,
      example: 'group123',
      description: 'Channel ID. Cannot be empty or contain special characters.',
    }),
    channel_type: t.Integer({
      format: 'uint8',
      minimum: 2,
      maximum: 255,
      example: 2,
      description: 'Channel type. Cannot be 1 (person channel). (2=group, etc.)',
    }),
    temp_subscriber: t.Optional(
      t.UnionEnum([0, 1], {
        example: 0,
        description:
          'Whether these are temporary subscribers (0=no, 1=yes). Temporary subscribers are no longer supported in new versions.',
        default: undefined,
      }),
    ),
    subscribers: t.Array(t.String(), {
      minItems: 1,
      example: ['user1', 'user2', 'user3'],
      description: 'List of user IDs to remove from subscribers. Cannot be empty.',
    }),
  },
  {
    description:
      'Request to remove subscribers from a channel. Not supported for person channels. Will also delete their conversations.',
  },
)

export const MessageHeaderSchema = t.Object({
  no_persist: t.Optional(
    t.UnionEnum([0, 1], {
      example: 0,
      description: 'Whether message should not be persisted (0=persist, 1=no persist)',
      default: undefined,
    }),
  ),
  red_dot: t.Optional(
    t.UnionEnum([0, 1], {
      example: 1,
      description: 'Whether to show red dot notification (0=no, 1=yes)',
      default: undefined,
    }),
  ),
  sync_once: t.Optional(
    t.UnionEnum([0, 1], {
      example: 0,
      description: 'Whether message should be synced only once (0=no, 1=yes)',
      default: undefined,
    }),
  ),
})

export const MessageSendRequestSchema = t.Object({
  header: t.Optional(MessageHeaderSchema),
  client_msg_no: t.Optional(t.String({ example: 'client_msg_123' })),
  stream_no: t.Optional(t.String({ example: 'stream_456' })),
  from_uid: t.Optional(t.String({ example: 'user123' })),
  channel_id: t.Optional(t.String({ example: 'group123' })),
  channel_type: t.Optional(t.Integer({ format: 'int8', maximum: 9007199254740991, example: 2 })),
  expire: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: 'Message expiration time in seconds',
    }),
  ),
  subscribers: t.Optional(
    t.Array(t.String(), { description: 'Specific subscribers to send message to' }),
  ),
  payload: t.String({
    format: 'byte',
    example: 'SGVsbG8gV29ybGQ=',
    description: 'Base64 encoded message content',
  }),
  tag_key: t.Optional(t.String({ example: 'important' })),
})

export const MessageSendResponseSchema = t.Object({
  message_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 123456789 }),
  ),
  message_seq: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1001 })),
  client_msg_no: t.Optional(t.String({ example: 'client_msg_123' })),
})

export const MessageEventKeyMetaSchema = t.Object({
  event_key: t.Optional(
    t.String({ example: 'main', description: 'Event key identifier inside the message.' }),
  ),
  status: t.Optional(
    t.UnionEnum(['open', 'closed', 'error', 'cancelled'], {
      example: 'open',
      description: 'Current status of this event key projection.',
      default: undefined,
    }),
  ),
  last_msg_event_seq: t.Optional(
    t.Integer({
      format: 'uint64',
      maximum: 9007199254740991,
      example: 12,
      description: 'Last msg_event_seq applied to this event key.',
    }),
  ),
  snapshot: t.Optional(t.Unknown()),
  end_reason: t.Optional(
    t.Integer({
      format: 'uint8',
      maximum: 9007199254740991,
      example: 0,
      description: 'Terminal reason code for stream-like event types.',
    }),
  ),
  error: t.Optional(
    t.String({ example: '', description: 'Terminal error text for stream.error.' }),
  ),
})

export const MessageEventMetaSchema = t.Object({
  has_events: t.Optional(
    t.Boolean({ example: true, description: 'Whether this message has associated event states.' }),
  ),
  event_version: t.Optional(
    t.Integer({
      format: 'uint64',
      maximum: 9007199254740991,
      example: 12,
      description: 'Version of event projection (currently equals last_msg_event_seq).',
    }),
  ),
  last_msg_event_seq: t.Optional(
    t.Integer({
      format: 'uint64',
      maximum: 9007199254740991,
      example: 12,
      description: 'Largest msg_event_seq among all event keys.',
    }),
  ),
  event_key_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'Count of event keys associated with this message.',
    }),
  ),
  open_event_key_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Count of event keys still in open state.',
    }),
  ),
  event_keys: t.Optional(t.Array(MessageEventKeyMetaSchema)),
})

export const MessageEventSyncHintSchema = t.Object({
  client_msg_no: t.Optional(
    t.String({
      example: '550e8400-e29b-41d4-a716-446655440000',
      description: 'Anchor message client message number.',
    }),
  ),
  from_msg_event_seq: t.Optional(
    t.Integer({
      format: 'uint64',
      maximum: 9007199254740991,
      example: 0,
      description: 'Suggested cursor for `/message/eventsync`.',
    }),
  ),
})

export const MessageResponseSchema = t.Object({
  header: t.Optional(MessageHeaderSchema),
  setting: t.Optional(
    t.Integer({
      format: 'uint8',
      maximum: 9007199254740991,
      example: 0,
      description: 'Message setting flags.',
    }),
  ),
  message_id: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 123456789 }),
  ),
  message_idstr: t.Optional(
    t.String({ example: '123456789', description: 'String representation of message_id.' }),
  ),
  message_seq: t.Optional(
    t.Integer({ format: 'uint64', maximum: 9007199254740991, example: 1001 }),
  ),
  client_msg_no: t.Optional(t.String({ example: 'client_msg_123' })),
  end: t.Optional(
    t.Integer({
      format: 'uint8',
      maximum: 9007199254740991,
      example: 0,
      description: 'Legacy stream end flag (1 means stream reached terminal state).',
    }),
  ),
  end_reason: t.Optional(
    t.Integer({
      format: 'uint8',
      maximum: 9007199254740991,
      example: 0,
      description: 'Legacy stream end reason code.',
    }),
  ),
  error: t.Optional(t.String({ example: '', description: 'Legacy stream error message.' })),
  stream_data: t.Optional(
    t.String({
      format: 'byte',
      description: 'Legacy merged stream data from main event_key snapshot.',
    }),
  ),
  event_meta: t.Optional(MessageEventMetaSchema),
  event_sync_hint: t.Optional(MessageEventSyncHintSchema),
  from_uid: t.Optional(t.String({ example: 'user123' })),
  channel_id: t.Optional(t.String({ example: 'group123' })),
  channel_type: t.Optional(t.Integer({ format: 'uint8', maximum: 9007199254740991, example: 2 })),
  topic: t.Optional(t.String({ example: 'topic_1' })),
  expire: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991, example: 0 })),
  timestamp: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1640995200 }),
  ),
  payload: t.Optional(t.String({ format: 'byte', example: 'SGVsbG8gV29ybGQ=' })),
})

export const MessagesSearchRequestSchema = t.Object({
  message_ids: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }), {
    example: [123456789, 123456790, 123456791],
  }),
})

export const MessageSearchRequestSchema = t.Object({
  message_id: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 123456789 }),
})

export const ClearUnreadRequestSchema = t.Object({
  uid: t.String({ example: 'user123' }),
  channel_id: t.String({ example: 'group123' }),
  channel_type: t.Integer({ format: 'int8', maximum: 9007199254740991, example: 2 }),
})

export const ConversationListRequestSchema = t.Object({
  uid: t.String({ example: 'user123', description: 'User ID' }),
  cursor: t.Optional(t.String({ description: 'Opaque membership directory cursor' })),
  limit: t.Optional(
    t.Integer({ minimum: 1, maximum: 200, description: 'Maximum membership candidates scanned' }),
  ),
  completed_coverage: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: "Coverage timestamp from the client's last completed directory pass",
    }),
  ),
})

export const LegacyConversationSyncRequestSchema = t.Object({
  uid: t.String({ example: 'user123', description: 'User ID' }),
  version: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Legacy sync version. A positive value resumes from the effective read position when no channel cursor is supplied.',
    }),
  ),
  last_msg_seqs: t.Optional(
    t.String({
      example: 'group123:2:100|user456:1:20',
      description:
        'Legacy per-channel cursors encoded as channel_id:channel_type:last_message_seq entries separated by |.',
    }),
  ),
  msg_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 20,
      description: 'Maximum recent messages returned per conversation.',
    }),
  ),
  only_unread: t.Optional(
    t.UnionEnum([0, 1], {
      description: 'Return unread conversations and channels explicitly present in last_msg_seqs.',
      default: undefined,
    }),
  ),
  exclude_channel_types: t.Optional(
    t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 }), {
      description: 'Legacy channel types to exclude unless explicitly present in last_msg_seqs.',
    }),
  ),
  page: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Legacy one-based page number. Zero disables pagination.',
    }),
  ),
  page_size: t.Optional(
    t.Integer({
      maximum: 500,
      description:
        'Legacy page size. Values at or below zero default to 100 when page is positive.',
    }),
  ),
})

export const ConversationListKeySchema = t.Object({
  channel_id: t.String({ example: 'group123' }),
  channel_type: t.Integer({ format: 'int8', maximum: 9007199254740991, example: 2 }),
})

export const ConversationLastMessageSchema = t.Object({
  message_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1001 })),
  message_idstr: t.Optional(t.String({ example: '1001' })),
  message_seq: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  from_uid: t.Optional(t.String({ example: 'user123' })),
  client_msg_no: t.Optional(t.String()),
  server_timestamp_ms: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  payload: t.Optional(t.String({ format: 'byte' })),
})

export const ConversationListItemSchema = t.Intersect([
  ConversationListKeySchema,
  t.Object({
    active_at: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    read_seq: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    deleted_to_seq: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    unread: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    last_message: t.Optional(t.Union([ConversationLastMessageSchema, t.Null()])),
  }),
])

export const ConversationListResponseSchema = t.Object({
  conversations: t.Array(ConversationListItemSchema),
  deletes: t.Array(ConversationListKeySchema),
  next_cursor: t.Optional(t.String()),
  done: t.Boolean(),
  coverage: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  tombstones_retained_since: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  reset_required: t.Boolean(),
})

export const LegacyConversationSyncItemSchema = t.Object({
  channel_id: t.String(),
  channel_type: t.Integer({ format: 'uint8', maximum: 9007199254740991 }),
  unread: t.Integer({ format: 'uint64', maximum: 9007199254740991 }),
  timestamp: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Last returned message timestamp in Unix seconds.',
  }),
  last_msg_seq: t.Integer({ format: 'uint64', maximum: 9007199254740991 }),
  last_client_msg_no: t.String(),
  offset_msg_seq: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  readed_to_msg_seq: t.Integer({ format: 'uint64', maximum: 9007199254740991 }),
  version: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Last returned message timestamp expressed as Unix nanoseconds.',
  }),
  recents: t.Array(MessageResponseSchema),
})

export const ConnectionInfoSchema = t.Object({
  cid: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 12345 })),
  uid: t.Optional(t.String({ example: 'user123' })),
  device_id: t.Optional(t.String({ example: 'device_456' })),
  device_flag: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  uptime: t.Optional(t.String({ example: '1h30m' })),
  idle: t.Optional(t.String({ example: '5m' })),
  in_msgs: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 100 })),
  out_msgs: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 95 })),
  in_bytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10240 })),
  out_bytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 9728 })),
})

export const ConnzResponseSchema = t.Object({
  now: t.Optional(t.Date({ example: '2023-01-01T12:00:00Z' })),
  num_connections: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1000 })),
  total: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1000 })),
  offset: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
  limit: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20 })),
  connections: t.Optional(t.Array(ConnectionInfoSchema)),
})

export const VarzResponseSchema = t.Object({
  server_id: t.Optional(t.String({ example: '1' })),
  server_name: t.Optional(t.String({ example: 'WuKongIM' })),
  version: t.Optional(t.String({ example: '2.0.0' })),
  connections: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1000 })),
  uptime: t.Optional(t.String({ example: '24h30m' })),
  cpu: t.Optional(t.Number({ format: 'float', example: 15.5 })),
  mem: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 536870912 })),
  in_msgs: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10000 })),
  out_msgs: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 9500 })),
  in_bytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1048576 })),
  out_bytes: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 972800 })),
})

export const LoginRequestSchema = t.Object({
  username: t.String({ example: 'admin' }),
  password: t.String({ example: 'password123' }),
})

export const LoginResponseSchema = t.Object({
  token: t.Optional(t.String({ example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' })),
  expire: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1640995200 }),
  ),
})

export const BlacklistRequestSchema = t.Object(
  {
    channel_id: t.String({
      minLength: 1,
      maxLength: 64,
      example: 'group123',
      description: 'Channel ID. Cannot be empty or contain special characters.',
    }),
    channel_type: t.Integer({
      format: 'uint8',
      minimum: 1,
      maximum: 255,
      example: 2,
      description: 'Channel type. Cannot be 0. (1=person, 2=group, etc.)',
    }),
    uids: t.Optional(
      t.Array(t.String(), {
        example: ['user1', 'user2', 'user3'],
        description:
          'List of user IDs to add/remove from blacklist. Required for add/remove operations, optional for set operation.',
      }),
    ),
  },
  {
    examples: {
      add_blacklist: {
        summary: 'Add users to blacklist',
        value: { channel_id: 'group123', channel_type: 2, uids: ['user1', 'user2'] },
      },
      set_blacklist: {
        summary: 'Set complete blacklist',
        value: { channel_id: 'group123', channel_type: 2, uids: ['user1', 'user2', 'user3'] },
      },
      clear_blacklist: {
        summary: 'Clear entire blacklist',
        value: { channel_id: 'group123', channel_type: 2, uids: [] },
      },
    },
    description:
      'Request to manage channel blacklist. For blacklist_set operation, uids can be empty to clear the entire blacklist.',
  },
)

export const WhitelistRequestSchema = t.Object(
  {
    channel_id: t.String({
      minLength: 1,
      maxLength: 64,
      example: 'group123',
      description: 'Channel ID. Cannot be empty or contain special characters.',
    }),
    channel_type: t.Integer({
      format: 'uint8',
      minimum: 1,
      maximum: 255,
      example: 2,
      description: 'Channel type. Cannot be 0. (1=person, 2=group, etc.)',
    }),
    uids: t.Optional(
      t.Array(t.String(), {
        example: ['user1', 'user2', 'user3'],
        description:
          'List of user IDs to add/remove from whitelist. Required for add/remove operations, optional for set operation.',
      }),
    ),
  },
  {
    examples: {
      add_whitelist: {
        summary: 'Add users to whitelist',
        value: { channel_id: 'group123', channel_type: 2, uids: ['user1', 'user2'] },
      },
      set_whitelist: {
        summary: 'Set complete whitelist',
        value: { channel_id: 'group123', channel_type: 2, uids: ['user1', 'user2', 'user3'] },
      },
      clear_whitelist: {
        summary: 'Clear entire whitelist',
        value: { channel_id: 'group123', channel_type: 2, uids: [] },
      },
    },
    description:
      'Request to manage channel whitelist. For whitelist_set operation, uids can be empty to clear the entire whitelist.',
  },
)

export const MigrateResultResponseSchema = t.Object({
  status: t.Optional(
    t.UnionEnum(['running', 'completed', 'migrated'], { example: 'completed', default: undefined }),
  ),
  step: t.Optional(t.String({ example: 'message' })),
  last_err: t.Optional(t.Union([t.String({ example: null }), t.Null()])),
  try_count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
})

export const ChannelMessageSyncRequestSchema = t.Object({
  login_uid: t.String({ example: 'user123', description: 'Current logged in user ID' }),
  channel_id: t.String({ example: 'channel456', description: 'Channel ID' }),
  channel_type: t.UnionEnum([1, 2], {
    description: 'Channel type (1=person, 2=group)',
    default: undefined,
  }),
  start_message_seq: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 100,
      description: 'Start message sequence (inclusive)',
    }),
  ),
  end_message_seq: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 200,
      description: 'End message sequence (exclusive)',
    }),
  ),
  limit: t.Optional(
    t.Integer({ maximum: 10000, example: 50, description: 'Maximum number of messages to return' }),
  ),
  pull_mode: t.Optional(
    t.UnionEnum([0, 1], { description: 'Pull mode (0=down, 1=up)', default: undefined }),
  ),
  event_summary_mode: t.Optional(
    t.UnionEnum(['basic', 'full'], {
      example: 'full',
      description:
        'Event summary mode for stream messages (`basic` or `full`). `full` includes snapshot payload.',
      default: 'full',
    }),
  ),
})

export const ChannelMessageSyncResponseSchema = t.Object({
  start_message_seq: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 100, description: 'Start message sequence' }),
  ),
  end_message_seq: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 200, description: 'End message sequence' }),
  ),
  more: t.Optional(
    t.UnionEnum([0, 1], {
      description: 'Whether there are more messages (1=yes, 0=no)',
      default: undefined,
    }),
  ),
  messages: t.Optional(t.Array(MessageResponseSchema)),
})

export const TagResponseSchema = t.Object({
  tag: t.Optional(t.String({ example: 'important', description: 'Tag name' })),
  count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 42,
      description: 'Number of items with this tag',
    }),
  ),
})

export const TagRemoveRequestSchema = t.Object({
  tag: t.String({ example: 'obsolete', description: 'Tag name to remove' }),
})

export const ManagerLoginRequestSchema = t.Object({
  username: t.String({ example: 'admin', description: 'Manager username' }),
  password: t.String({ example: 'password123', description: 'Manager password' }),
})

export const ManagerLoginResponseSchema = t.Object({
  token: t.Optional(
    t.String({
      example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
      description: 'Authentication token',
    }),
  ),
  expires_in: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 3600,
      description: 'Token expiration time in seconds',
    }),
  ),
})

export const SystemSettingsResponseSchema = t.Object({
  logger: t.Optional(
    t.Object({
      trace_on: t.Optional(
        t.UnionEnum([0, 1], {
          description: 'Whether tracing is enabled (1=yes, 0=no)',
          default: undefined,
        }),
      ),
      loki_on: t.Optional(
        t.UnionEnum([0, 1], {
          description: 'Whether Loki logging is enabled (1=yes, 0=no)',
          default: undefined,
        }),
      ),
    }),
  ),
  prometheus_on: t.Optional(
    t.UnionEnum([0, 1], {
      description: 'Whether Prometheus metrics are enabled (1=yes, 0=no)',
      default: undefined,
    }),
  ),
  stress_on: t.Optional(
    t.UnionEnum([0, 1], {
      description: 'Whether stress testing is enabled (1=yes, 0=no)',
      default: undefined,
    }),
  ),
})

export const MessageSyncRequestSchema = t.Object({
  uid: t.String({ example: 'user123', description: 'User ID' }),
  message_seq: t.Optional(
    t.Integer({
      format: 'uint64',
      maximum: 9007199254740991,
      example: 12345,
      description: "Client's maximum message sequence number for incremental sync",
    }),
  ),
  limit: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 200,
      description: 'Maximum number of messages to sync',
      default: 200,
    }),
  ),
})

export const MessageSyncAckRequestSchema = t.Object({
  uid: t.String({ example: 'user123', description: 'User ID' }),
  last_message_seq: t.Integer({
    maximum: 9007199254740991,
    example: 12345,
    description: 'Last message sequence number acknowledged',
  }),
})

export const SetUnreadRequestSchema = t.Object({
  uid: t.String({ example: 'user123', description: 'User ID' }),
  channel_id: t.String({ example: 'channel456', description: 'Channel ID' }),
  channel_type: t.UnionEnum([1, 2], {
    description: 'Channel type (1=person, 2=group)',
    default: undefined,
  }),
  unread: t.Integer({
    maximum: 9007199254740991,
    example: 5,
    description: 'Maximum unread count; the stored read_seq never moves backward',
  }),
})

export const DeleteConversationRequestSchema = t.Object({
  uid: t.String({ example: 'user123', description: 'User ID' }),
  channel_id: t.String({ example: 'channel456', description: 'Channel ID' }),
  channel_type: t.UnionEnum([1, 2], {
    description: 'Channel type (1=person, 2=group)',
    default: undefined,
  }),
})

export const ChannelResponseSchema = t.Object({
  channel_id: t.Optional(t.String({ example: 'channel456', description: 'Channel ID' })),
  channel_type: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 2, description: 'Channel type' }),
  ),
  large: t.Optional(
    t.UnionEnum([0, 1], {
      description: 'Whether channel is large (1=yes, 0=no)',
      default: undefined,
    }),
  ),
  ban: t.Optional(
    t.UnionEnum([0, 1], {
      description: 'Whether channel is banned (1=yes, 0=no)',
      default: undefined,
    }),
  ),
  disband: t.Optional(
    t.UnionEnum([0, 1], {
      description: 'Whether channel is disbanded (1=yes, 0=no)',
      default: undefined,
    }),
  ),
})

export const TmpChannelSubscriberSetRequestSchema = t.Object(
  {
    channel_id: t.String({
      minLength: 1,
      maxLength: 64,
      example: 'tmp_channel_123',
      description: 'Temporary channel ID. Cannot contain special characters.',
    }),
    uids: t.Array(t.String(), {
      minItems: 1,
      example: ['user1', 'user2', 'user3'],
      description: 'List of user IDs to set as subscribers for the temporary channel',
    }),
  },
  {
    description:
      'Request to set subscribers for a temporary channel. Used for internal cluster communication.',
  },
)

export const UpdatePluginNoRequestSchema = t.Object({
  uid: t.String({ example: 'user123', description: 'User ID' }),
  plugin_no: t.String({ example: 'plugin_001', description: 'Plugin number' }),
})

export const EventAppendRequestSchema = t.Object(
  {
    channel_id: t.String({
      example: 'user_002',
      description: "Channel ID. For person-to-person channels, this is the peer's UID.",
    }),
    channel_type: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Channel type. 1 = person-to-person, 2 = group.',
    }),
    from_uid: t.Optional(
      t.String({
        example: 'user_001',
        description:
          'Sender UID. Auto-filled from cache if the anchor message was sent with `is_stream: 1` on the same node. Defaults to system UID if both cache miss and omitted.',
      }),
    ),
    message_id: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 123456789,
        description:
          'Message ID of the anchor message, used for online push correlation. Auto-filled from cache if the anchor message was sent with `is_stream: 1` on the same node.',
      }),
    ),
    client_msg_no: t.String({
      example: '550e8400-e29b-41d4-a716-446655440000',
      description: 'Client message number of the anchor message. The message must already exist.',
    }),
    event_id: t.String({
      example: 'evt_abc123',
      description:
        'Unique event identifier. Used for idempotency on persisted events (terminal events like stream.close / stream.error / stream.cancel).',
    }),
    event_type: t.String({
      example: 'stream.delta',
      description:
        'Event type. Case-insensitive. `stream.delta` uses in-memory fast path; other event types are persisted.',
    }),
    event_key: t.Optional(
      t.String({
        example: 'main',
        description:
          'Event key for partitioning multiple event lanes within the same message. Defaults to `main`.',
        default: 'main',
      }),
    ),
    visibility: t.Optional(
      t.UnionEnum(['public', 'private', 'restricted'], {
        example: 'public',
        description: 'Event visibility.',
        default: undefined,
      }),
    ),
    occurred_at: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1709827200000,
        description:
          'Event timestamp in milliseconds since epoch. Auto-filled with current time if omitted.',
      }),
    ),
    payload: t.Optional(
      t.Object(
        {},
        {
          example: { kind: 'text', delta: 'Hello' },
          description:
            'Event payload. Structure depends on event_type. For text deltas: `{"kind":"text","delta":"..."}`. For close: `{"end_reason":0}`. For error: `{"error":"..."}`. For non-text deltas: any JSON object.',
        },
      ),
    ),
    headers: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Optional key-value headers attached to the event.',
      }),
    ),
  },
  { description: "Append an event to a message's event stream." },
)

export const EventAppendResponseSchema = t.Object({
  client_msg_no: t.Optional(
    t.String({
      example: '550e8400-e29b-41d4-a716-446655440000',
      description: 'Client message number.',
    }),
  ),
  event_key: t.Optional(
    t.String({ example: 'main', description: 'Normalized event key (e.g. empty -> `main`).' }),
  ),
  event_id: t.Optional(t.String({ example: 'evt_abc123', description: 'Event ID echoed back.' })),
  msg_event_seq: t.Optional(
    t.Integer({
      format: 'uint64',
      maximum: 9007199254740991,
      example: 5,
      description:
        'Message-level event sequence number. For delta events (cache path), this is the last persisted seq. For persisted events, this is the newly allocated seq.',
    }),
  ),
  stream_status: t.Optional(
    t.UnionEnum(['open', 'closed', 'error', 'cancelled'], {
      example: 'open',
      description: 'Current event-key status after applying this event.',
      default: undefined,
    }),
  ),
  channel_id: t.Optional(
    t.String({ example: 'user_002', description: 'Channel ID (original, not fakeChannelID).' }),
  ),
  channel_type: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1, description: 'Channel type.' }),
  ),
  from_uid: t.Optional(t.String({ example: 'user_001', description: 'Sender UID.' })),
})

export const EventSyncRequestSchema = t.Object(
  {
    channel_id: t.String({ example: 'user_002', description: 'Channel ID.' }),
    channel_type: t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Channel type. 1 = person, 2 = group.',
    }),
    from_uid: t.Optional(
      t.String({
        example: 'user_001',
        description:
          'Sender UID. Required for person-to-person channels to compute the internal channel ID.',
      }),
    ),
    client_msg_no: t.String({
      example: '550e8400-e29b-41d4-a716-446655440000',
      description: 'Client message number to sync events for.',
    }),
    event_key: t.Optional(
      t.String({
        example: 'main',
        description:
          'Optional event_key filter. If set, only projected state for this event key is returned.',
      }),
    ),
    from_msg_event_seq: t.Optional(
      t.Integer({
        format: 'uint64',
        maximum: 9007199254740991,
        example: 0,
        description:
          'Cursor: only return events with `msg_event_seq > from_msg_event_seq`. Use 0 to fetch from the beginning.',
        default: 0,
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 2000,
        example: 50,
        description: 'Maximum number of events to return. Default 200, max 2000.',
        default: 200,
      }),
    ),
    include_private: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description:
          'Set to 1 to include events with `private` or `restricted` visibility. Default 0 (exclude).',
        default: 0,
      }),
    ),
  },
  { description: 'Sync events for a specific message.' },
)

export const EventSyncItemSchema = t.Object(
  {
    msg_event_seq: t.Optional(
      t.Integer({
        format: 'uint64',
        maximum: 9007199254740991,
        example: 3,
        description: 'Event sequence number.',
      }),
    ),
    event_id: t.Optional(
      t.String({ example: 'evt_close_1', description: 'Last event ID applied to this event key.' }),
    ),
    event_key: t.Optional(t.String({ example: 'main', description: 'Event key identifier.' })),
    event_type: t.Optional(
      t.String({
        example: 'stream.close',
        description: 'Last event type applied to this event key.',
      }),
    ),
    visibility: t.Optional(
      t.String({ example: 'public', description: 'Visibility of the last event.' }),
    ),
    occurred_at: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1709827200000,
        description: 'Timestamp of the last event in milliseconds.',
      }),
    ),
    payload: t.Optional(
      t.Object(
        {},
        {
          description:
            'Projected payload/snapshot. For text streams, typically `{"kind":"text","text":"..."}`.',
        },
      ),
    ),
  },
  {
    description:
      'Projected event state built from stored message-event state, not the raw append log.',
  },
)

export const EventSyncResponseSchema = t.Object({
  client_msg_no: t.Optional(
    t.String({
      example: '550e8400-e29b-41d4-a716-446655440000',
      description: 'Echoed client message number.',
    }),
  ),
  from_msg_event_seq: t.Optional(
    t.Integer({
      format: 'uint64',
      maximum: 9007199254740991,
      example: 0,
      description: 'The cursor that was passed in the request.',
    }),
  ),
  next_msg_event_seq: t.Optional(
    t.Integer({
      format: 'uint64',
      maximum: 9007199254740991,
      example: 5,
      description:
        'Cursor for the next page. Pass this as `from_msg_event_seq` in the next request.',
    }),
  ),
  more: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: '1 if there are more events beyond this page, 0 otherwise.',
    }),
  ),
  filtered_by_event_key: t.Optional(
    t.String({
      example: '',
      description: 'The event_key filter applied, empty string if no filter.',
    }),
  ),
  events: t.Optional(
    t.Array(EventSyncItemSchema, {
      description: 'List of projected event states, ordered by msg_event_seq ascending.',
    }),
  ),
})

export const ErrorResponseSchema = t.Object({
  error: t.Optional(t.String({ example: 'Invalid request', description: 'Error message' })),
  message: t.Optional(
    t.String({
      example: 'The provided parameters are invalid',
      description: 'Detailed error description',
    }),
  ),
})
