import { Type, type Static } from 'typebox'

export const IMAddressResponseSchema = Type.Object(
  {
    tcp_addr: Type.Optional(Type.String({ examples: ['127.0.0.1:5100'] })),
    ws_addr: Type.Optional(Type.String({ examples: ['ws://127.0.0.1:5200'] })),
    wss_addr: Type.Optional(Type.String({ examples: ['wss://127.0.0.1:5300'] })),
  },
  { ref: 'IMAddressResponse' },
)

export type IMAddressResponse = Static<typeof IMAddressResponseSchema>

export const BatchIMAddressResponseSchema = Type.Object(
  {
    uids: Type.Optional(Type.Array(Type.String())),
    tcp_addr: Type.Optional(Type.String({ examples: ['127.0.0.1:5100'] })),
    ws_addr: Type.Optional(Type.String({ examples: ['ws://127.0.0.1:5200'] })),
    wss_addr: Type.Optional(Type.String({ examples: ['wss://127.0.0.1:5300'] })),
  },
  { ref: 'BatchIMAddressResponse' },
)

export type BatchIMAddressResponse = Static<typeof BatchIMAddressResponseSchema>

export const UpdateTokenRequestSchema = Type.Object(
  {
    uid: Type.String({ examples: ['user123'] }),
    token: Type.String({ examples: ['new_auth_token_here'] }),
    device_flag: Type.Optional(Type.Integer({ examples: [1] })),
    device_level: Type.Optional(Type.Integer({ examples: [1] })),
  },
  { ref: 'UpdateTokenRequest' },
)

export type UpdateTokenRequest = Static<typeof UpdateTokenRequestSchema>

export const DeviceQuitRequestSchema = Type.Object(
  {
    uid: Type.String({ examples: ['user123'] }),
    device_flag: Type.Optional(Type.Integer({ examples: [1] })),
  },
  { ref: 'DeviceQuitRequest' },
)

export type DeviceQuitRequest = Static<typeof DeviceQuitRequestSchema>

export const OnlineStatusResponseSchema = Type.Object(
  {
    uid: Type.Optional(Type.String({ examples: ['user123'] })),
    online: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [1] })),
    device_flag: Type.Optional(Type.Integer({ examples: [1] })),
  },
  { ref: 'OnlineStatusResponse' },
)

export type OnlineStatusResponse = Static<typeof OnlineStatusResponseSchema>

export const SystemUidsRequestSchema = Type.Object(
  { uids: Type.Array(Type.String(), { examples: [['system', 'admin', 'bot']] }) },
  { ref: 'SystemUidsRequest' },
)

export type SystemUidsRequest = Static<typeof SystemUidsRequestSchema>

export const SuccessResponseSchema = Type.Object(
  { status: Type.Optional(Type.String({ examples: ['ok'] })) },
  { ref: 'SuccessResponse' },
)

export type SuccessResponse = Static<typeof SuccessResponseSchema>

export const ConnectionRequestSchema = Type.Object(
  {
    uid: Type.String({ examples: ['user123'] }),
    conn_id: Type.Integer({ examples: [12345] }),
    node_id: Type.Optional(Type.Integer({ examples: [1] })),
    op_node_id: Type.Optional(Type.Integer({ examples: [1] })),
  },
  { ref: 'ConnectionRequest' },
)

export type ConnectionRequest = Static<typeof ConnectionRequestSchema>

export const ChannelCreateRequestSchema = Type.Object(
  {
    channel_id: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'Channel ID. Cannot be empty or contain special characters.',
      examples: ['group123'],
    }),
    channel_type: Type.Integer({
      minimum: 1,
      maximum: 255,
      description: 'Channel type. Cannot be 0. (1=person, 2=group, etc.)',
      examples: [2],
    }),
    large: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          "Whether it's a large group (0=no, 1=yes). Large groups have different performance characteristics.",
        examples: [0],
      }),
    ),
    ban: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Whether the channel is banned (0=no, 1=yes). Banned channels prevent all users from sending/receiving messages except system accounts.',
        examples: [0],
      }),
    ),
    disband: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Whether the channel is disbanded (0=no, 1=yes). Disbanded channels are marked as deleted.',
        examples: [0],
      }),
    ),
    send_ban: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Whether sending messages is banned (0=no, 1=yes). When enabled, all members cannot send messages but can receive them. For person channels, the user can receive but not send messages.',
        examples: [0],
      }),
    ),
    allow_stranger: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Whether to allow strangers to send messages (0=no, 1=yes). Currently only supported for person channels. When enabled, strangers can send messages to the user.',
        examples: [0],
      }),
    ),
    reset: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Whether to reset subscribers (0=no, 1=yes). When enabled, all existing subscribers will be removed before adding new ones.',
        examples: [0],
      }),
    ),
    subscribers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of initial subscriber user IDs. Not supported for person channels (channel_type=1).',
        examples: [['user1', 'user2', 'user3']],
      }),
    ),
  },
  {
    ref: 'ChannelCreateRequest',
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
  },
)

export type ChannelCreateRequest = Static<typeof ChannelCreateRequestSchema>

export const ChannelInfoRequestSchema = Type.Object(
  {
    channel_id: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'Channel ID. Cannot be empty.',
      examples: ['group123'],
    }),
    channel_type: Type.Integer({
      minimum: 1,
      maximum: 255,
      description: 'Channel type. Cannot be 0. (1=person, 2=group, etc.)',
      examples: [2],
    }),
    large: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: "Whether it's a large group (0=no, 1=yes)",
        examples: [0],
      }),
    ),
    ban: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'Whether the channel is banned (0=no, 1=yes)',
        examples: [0],
      }),
    ),
    disband: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'Whether the channel is disbanded (0=no, 1=yes)',
        examples: [0],
      }),
    ),
    send_ban: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'Whether sending messages is banned (0=no, 1=yes)',
        examples: [0],
      }),
    ),
    allow_stranger: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Whether to allow strangers to send messages (0=no, 1=yes). Only supported for person channels.',
        examples: [0],
      }),
    ),
  },
  {
    ref: 'ChannelInfoRequest',
    description:
      'Request to update or add channel basic information without affecting subscribers.',
    examples: [
      { channel_id: 'group123', channel_type: 2, large: 1, ban: 0, send_ban: 0 },
      { channel_id: 'user123', channel_type: 1, allow_stranger: 1, send_ban: 0 },
    ],
  },
)

export type ChannelInfoRequest = Static<typeof ChannelInfoRequestSchema>

export const ChannelRequestSchema = Type.Object(
  {
    channel_id: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'Channel ID. Cannot be empty.',
      examples: ['group123'],
    }),
    channel_type: Type.Integer({
      minimum: 1,
      maximum: 255,
      description: 'Channel type (1=person, 2=group, etc.)',
      examples: [2],
    }),
  },
  {
    ref: 'ChannelRequest',
    description: 'Generic channel request containing only channel_id and channel_type.',
  },
)

export type ChannelRequest = Static<typeof ChannelRequestSchema>

export const ChannelDeleteRequestSchema = Type.Object(
  {
    channel_id: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'Channel ID to delete. Cannot be empty.',
      examples: ['group123'],
    }),
    channel_type: Type.Integer({
      minimum: 2,
      maximum: 255,
      description: 'Channel type. Cannot be 1 (person channel). (2=group, etc.)',
      examples: [2],
    }),
  },
  {
    ref: 'ChannelDeleteRequest',
    description:
      'Request to delete a channel. This will disband the channel and clear all messages. Not supported for person channels.',
  },
)

export type ChannelDeleteRequest = Static<typeof ChannelDeleteRequestSchema>

export const SubscriberAddRequestSchema = Type.Object(
  {
    channel_id: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'Channel ID. Cannot be empty or contain special characters.',
      examples: ['group123'],
    }),
    channel_type: Type.Integer({
      minimum: 0,
      maximum: 255,
      description: 'Channel type. Defaults to 2 (group) if 0. Cannot be 1 (person channel).',
      examples: [2],
    }),
    reset: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Whether to reset existing subscribers (0=no, 1=yes). When enabled, all existing subscribers will be removed before adding new ones.',
        examples: [0],
      }),
    ),
    temp_subscriber: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Whether these are temporary subscribers (0=no, 1=yes). Temporary subscribers are no longer supported in new versions.',
        examples: [0],
      }),
    ),
    subscribers: Type.Array(Type.String(), {
      minItems: 1,
      description: 'List of user IDs to add as subscribers. Cannot be empty.',
      examples: [['user1', 'user2', 'user3']],
    }),
  },
  {
    ref: 'SubscriberAddRequest',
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
  },
)

export type SubscriberAddRequest = Static<typeof SubscriberAddRequestSchema>

export const SubscriberRemoveRequestSchema = Type.Object(
  {
    channel_id: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'Channel ID. Cannot be empty or contain special characters.',
      examples: ['group123'],
    }),
    channel_type: Type.Integer({
      minimum: 2,
      maximum: 255,
      description: 'Channel type. Cannot be 1 (person channel). (2=group, etc.)',
      examples: [2],
    }),
    temp_subscriber: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Whether these are temporary subscribers (0=no, 1=yes). Temporary subscribers are no longer supported in new versions.',
        examples: [0],
      }),
    ),
    subscribers: Type.Array(Type.String(), {
      minItems: 1,
      description: 'List of user IDs to remove from subscribers. Cannot be empty.',
      examples: [['user1', 'user2', 'user3']],
    }),
  },
  {
    ref: 'SubscriberRemoveRequest',
    description:
      'Request to remove subscribers from a channel. Not supported for person channels. Will also delete their conversations.',
  },
)

export type SubscriberRemoveRequest = Static<typeof SubscriberRemoveRequestSchema>

export const MessageHeaderSchema = Type.Object(
  {
    no_persist: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'Whether message should not be persisted (0=persist, 1=no persist)',
        examples: [0],
      }),
    ),
    red_dot: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'Whether to show red dot notification (0=no, 1=yes)',
        examples: [1],
      }),
    ),
    sync_once: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'Whether message should be synced only once (0=no, 1=yes)',
        examples: [0],
      }),
    ),
  },
  { ref: 'MessageHeader' },
)

export type MessageHeader = Static<typeof MessageHeaderSchema>

export const MessageSendRequestSchema = Type.Object(
  {
    header: Type.Optional(MessageHeaderSchema),
    client_msg_no: Type.Optional(Type.String({ examples: ['client_msg_123'] })),
    stream_no: Type.Optional(Type.String({ examples: ['stream_456'] })),
    from_uid: Type.Optional(Type.String({ examples: ['user123'] })),
    channel_id: Type.Optional(Type.String({ examples: ['group123'] })),
    channel_type: Type.Optional(Type.Integer({ examples: [2] })),
    expire: Type.Optional(
      Type.Integer({ description: 'Message expiration time in seconds', examples: [0] }),
    ),
    subscribers: Type.Optional(
      Type.Array(Type.String(), { description: 'Specific subscribers to send message to' }),
    ),
    payload: Type.String({
      description: 'Base64 encoded message content',
      examples: ['SGVsbG8gV29ybGQ='],
    }),
    tag_key: Type.Optional(Type.String({ examples: ['important'] })),
  },
  { ref: 'MessageSendRequest' },
)

export type MessageSendRequest = Static<typeof MessageSendRequestSchema>

export const MessageSendResponseSchema = Type.Object(
  {
    message_id: Type.Optional(Type.Integer({ examples: [123456789] })),
    message_seq: Type.Optional(Type.Integer({ examples: [1001] })),
    client_msg_no: Type.Optional(Type.String({ examples: ['client_msg_123'] })),
  },
  { ref: 'MessageSendResponse' },
)

export type MessageSendResponse = Static<typeof MessageSendResponseSchema>

export const MessageEventKeyMetaSchema = Type.Object(
  {
    event_key: Type.Optional(
      Type.String({ description: 'Event key identifier inside the message.', examples: ['main'] }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('open'),
          Type.Literal('closed'),
          Type.Literal('error'),
          Type.Literal('cancelled'),
        ],
        { description: 'Current status of this event key projection.', examples: ['open'] },
      ),
    ),
    last_msg_event_seq: Type.Optional(
      Type.Integer({
        description: 'Last msg_event_seq applied to this event key.',
        examples: [12],
      }),
    ),
    snapshot: Type.Optional(
      Type.Union([
        Type.Any({
          description: 'Optional merged snapshot payload (present in full summary mode).',
        }),
        Type.Null(),
      ]),
    ),
    end_reason: Type.Optional(
      Type.Integer({
        description: 'Terminal reason code for stream-like event types.',
        examples: [0],
      }),
    ),
    error: Type.Optional(
      Type.String({ description: 'Terminal error text for stream.error.', examples: [''] }),
    ),
  },
  { ref: 'MessageEventKeyMeta' },
)

export type MessageEventKeyMeta = Static<typeof MessageEventKeyMetaSchema>

export const MessageEventMetaSchema = Type.Object(
  {
    has_events: Type.Optional(
      Type.Boolean({
        description: 'Whether this message has associated event states.',
        examples: [true],
      }),
    ),
    event_version: Type.Optional(
      Type.Integer({
        description: 'Version of event projection (currently equals last_msg_event_seq).',
        examples: [12],
      }),
    ),
    last_msg_event_seq: Type.Optional(
      Type.Integer({ description: 'Largest msg_event_seq among all event keys.', examples: [12] }),
    ),
    event_key_count: Type.Optional(
      Type.Integer({
        description: 'Count of event keys associated with this message.',
        examples: [2],
      }),
    ),
    open_event_key_count: Type.Optional(
      Type.Integer({ description: 'Count of event keys still in open state.', examples: [1] }),
    ),
    event_keys: Type.Optional(Type.Array(MessageEventKeyMetaSchema)),
  },
  { ref: 'MessageEventMeta' },
)

export type MessageEventMeta = Static<typeof MessageEventMetaSchema>

export const MessageEventSyncHintSchema = Type.Object(
  {
    client_msg_no: Type.Optional(
      Type.String({
        description: 'Anchor message client message number.',
        examples: ['550e8400-e29b-41d4-a716-446655440000'],
      }),
    ),
    from_msg_event_seq: Type.Optional(
      Type.Integer({ description: 'Suggested cursor for `/message/eventsync`.', examples: [0] }),
    ),
  },
  { ref: 'MessageEventSyncHint' },
)

export type MessageEventSyncHint = Static<typeof MessageEventSyncHintSchema>

export const MessageResponseSchema = Type.Object(
  {
    header: Type.Optional(MessageHeaderSchema),
    setting: Type.Optional(Type.Integer({ description: 'Message setting flags.', examples: [0] })),
    message_id: Type.Optional(Type.Integer({ examples: [123456789] })),
    message_idstr: Type.Optional(
      Type.String({ description: 'String representation of message_id.', examples: ['123456789'] }),
    ),
    message_seq: Type.Optional(Type.Integer({ examples: [1001] })),
    client_msg_no: Type.Optional(Type.String({ examples: ['client_msg_123'] })),
    end: Type.Optional(
      Type.Integer({
        description: 'Legacy stream end flag (1 means stream reached terminal state).',
        examples: [0],
      }),
    ),
    end_reason: Type.Optional(
      Type.Integer({ description: 'Legacy stream end reason code.', examples: [0] }),
    ),
    error: Type.Optional(
      Type.String({ description: 'Legacy stream error message.', examples: [''] }),
    ),
    stream_data: Type.Optional(
      Type.String({ description: 'Legacy merged stream data from main event_key snapshot.' }),
    ),
    event_meta: Type.Optional(MessageEventMetaSchema),
    event_sync_hint: Type.Optional(MessageEventSyncHintSchema),
    from_uid: Type.Optional(Type.String({ examples: ['user123'] })),
    channel_id: Type.Optional(Type.String({ examples: ['group123'] })),
    channel_type: Type.Optional(Type.Integer({ examples: [2] })),
    topic: Type.Optional(Type.String({ examples: ['topic_1'] })),
    expire: Type.Optional(Type.Integer({ examples: [0] })),
    timestamp: Type.Optional(Type.Integer({ examples: [1640995200] })),
    payload: Type.Optional(Type.String({ examples: ['SGVsbG8gV29ybGQ='] })),
  },
  { ref: 'MessageResponse' },
)

export type MessageResponse = Static<typeof MessageResponseSchema>

export const MessagesSearchRequestSchema = Type.Object(
  { message_ids: Type.Array(Type.Integer(), { examples: [[123456789, 123456790, 123456791]] }) },
  { ref: 'MessagesSearchRequest' },
)

export type MessagesSearchRequest = Static<typeof MessagesSearchRequestSchema>

export const MessageSearchRequestSchema = Type.Object(
  { message_id: Type.Integer({ examples: [123456789] }) },
  { ref: 'MessageSearchRequest' },
)

export type MessageSearchRequest = Static<typeof MessageSearchRequestSchema>

export const ClearUnreadRequestSchema = Type.Object(
  {
    uid: Type.String({ examples: ['user123'] }),
    channel_id: Type.String({ examples: ['group123'] }),
    channel_type: Type.Integer({ examples: [2] }),
  },
  { ref: 'ClearUnreadRequest' },
)

export type ClearUnreadRequest = Static<typeof ClearUnreadRequestSchema>

export const ConversationListRequestSchema = Type.Object(
  {
    uid: Type.String({ description: 'User ID', examples: ['user123'] }),
    cursor: Type.Optional(Type.String({ description: 'Opaque membership directory cursor' })),
    limit: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 200,
        description: 'Maximum membership candidates scanned',
      }),
    ),
    completed_coverage: Type.Optional(
      Type.Integer({
        description: "Coverage timestamp from the client's last completed directory pass",
      }),
    ),
  },
  { ref: 'ConversationListRequest' },
)

export type ConversationListRequest = Static<typeof ConversationListRequestSchema>

export const LegacyConversationSyncRequestSchema = Type.Object(
  {
    uid: Type.String({ description: 'User ID', examples: ['user123'] }),
    version: Type.Optional(
      Type.Integer({
        description:
          'Legacy sync version. A positive value resumes from the effective read position when no channel cursor is supplied.',
      }),
    ),
    last_msg_seqs: Type.Optional(
      Type.String({
        description:
          'Legacy per-channel cursors encoded as channel_id:channel_type:last_message_seq entries separated by |.',
        examples: ['group123:2:100|user456:1:20'],
      }),
    ),
    msg_count: Type.Optional(
      Type.Integer({
        description: 'Maximum recent messages returned per conversation.',
        examples: [20],
      }),
    ),
    only_unread: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Return unread conversations and channels explicitly present in last_msg_seqs.',
      }),
    ),
    exclude_channel_types: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'Legacy channel types to exclude unless explicitly present in last_msg_seqs.',
      }),
    ),
    page: Type.Optional(
      Type.Integer({ description: 'Legacy one-based page number. Zero disables pagination.' }),
    ),
    page_size: Type.Optional(
      Type.Integer({
        maximum: 500,
        description:
          'Legacy page size. Values at or below zero default to 100 when page is positive.',
      }),
    ),
  },
  { ref: 'LegacyConversationSyncRequest' },
)

export type LegacyConversationSyncRequest = Static<typeof LegacyConversationSyncRequestSchema>

export const ConversationListKeySchema = Type.Object(
  {
    channel_id: Type.String({ examples: ['group123'] }),
    channel_type: Type.Integer({ examples: [2] }),
  },
  { ref: 'ConversationListKey' },
)

export type ConversationListKey = Static<typeof ConversationListKeySchema>

export const ConversationLastMessageSchema = Type.Object(
  {
    message_id: Type.Optional(Type.Integer({ examples: [1001] })),
    message_idstr: Type.Optional(Type.String({ examples: ['1001'] })),
    message_seq: Type.Optional(Type.Integer()),
    from_uid: Type.Optional(Type.String({ examples: ['user123'] })),
    client_msg_no: Type.Optional(Type.String()),
    server_timestamp_ms: Type.Optional(Type.Integer()),
    payload: Type.Optional(Type.String()),
  },
  { ref: 'ConversationLastMessage' },
)

export type ConversationLastMessage = Static<typeof ConversationLastMessageSchema>

export const ConversationListItemSchema = Type.Intersect(
  [
    ConversationListKeySchema,
    Type.Object({
      active_at: Type.Optional(Type.Integer()),
      read_seq: Type.Optional(Type.Integer()),
      deleted_to_seq: Type.Optional(Type.Integer()),
      unread: Type.Optional(Type.Integer()),
      last_message: Type.Optional(Type.Union([ConversationLastMessageSchema, Type.Null()])),
    }),
  ],
  { ref: 'ConversationListItem' },
)

export type ConversationListItem = Static<typeof ConversationListItemSchema>

export const ConversationListResponseSchema = Type.Object(
  {
    conversations: Type.Array(ConversationListItemSchema),
    deletes: Type.Array(ConversationListKeySchema),
    next_cursor: Type.Optional(Type.String()),
    done: Type.Boolean(),
    coverage: Type.Integer(),
    tombstones_retained_since: Type.Integer(),
    reset_required: Type.Boolean(),
  },
  { ref: 'ConversationListResponse' },
)

export type ConversationListResponse = Static<typeof ConversationListResponseSchema>

export const LegacyConversationSyncItemSchema = Type.Object(
  {
    channel_id: Type.String(),
    channel_type: Type.Integer(),
    unread: Type.Integer(),
    timestamp: Type.Integer({ description: 'Last returned message timestamp in Unix seconds.' }),
    last_msg_seq: Type.Integer(),
    last_client_msg_no: Type.String(),
    offset_msg_seq: Type.Integer(),
    readed_to_msg_seq: Type.Integer(),
    version: Type.Integer({
      description: 'Last returned message timestamp expressed as Unix nanoseconds.',
    }),
    recents: Type.Array(MessageResponseSchema),
  },
  { ref: 'LegacyConversationSyncItem' },
)

export type LegacyConversationSyncItem = Static<typeof LegacyConversationSyncItemSchema>

export const ConnectionInfoSchema = Type.Object(
  {
    cid: Type.Optional(Type.Integer({ examples: [12345] })),
    uid: Type.Optional(Type.String({ examples: ['user123'] })),
    device_id: Type.Optional(Type.String({ examples: ['device_456'] })),
    device_flag: Type.Optional(Type.Integer({ examples: [1] })),
    uptime: Type.Optional(Type.String({ examples: ['1h30m'] })),
    idle: Type.Optional(Type.String({ examples: ['5m'] })),
    in_msgs: Type.Optional(Type.Integer({ examples: [100] })),
    out_msgs: Type.Optional(Type.Integer({ examples: [95] })),
    in_bytes: Type.Optional(Type.Integer({ examples: [10240] })),
    out_bytes: Type.Optional(Type.Integer({ examples: [9728] })),
  },
  { ref: 'ConnectionInfo' },
)

export type ConnectionInfo = Static<typeof ConnectionInfoSchema>

export const ConnzResponseSchema = Type.Object(
  {
    now: Type.Optional(Type.String({ format: 'date-time', examples: ['2023-01-01T12:00:00Z'] })),
    num_connections: Type.Optional(Type.Integer({ examples: [1000] })),
    total: Type.Optional(Type.Integer({ examples: [1000] })),
    offset: Type.Optional(Type.Integer({ examples: [0] })),
    limit: Type.Optional(Type.Integer({ examples: [20] })),
    connections: Type.Optional(Type.Array(ConnectionInfoSchema)),
  },
  { ref: 'ConnzResponse' },
)

export type ConnzResponse = Static<typeof ConnzResponseSchema>

export const VarzResponseSchema = Type.Object(
  {
    server_id: Type.Optional(Type.String({ examples: ['1'] })),
    server_name: Type.Optional(Type.String({ examples: ['WuKongIM'] })),
    version: Type.Optional(Type.String({ examples: ['2.0.0'] })),
    connections: Type.Optional(Type.Integer({ examples: [1000] })),
    uptime: Type.Optional(Type.String({ examples: ['24h30m'] })),
    cpu: Type.Optional(Type.Number({ examples: [15.5] })),
    mem: Type.Optional(Type.Integer({ examples: [536870912] })),
    in_msgs: Type.Optional(Type.Integer({ examples: [10000] })),
    out_msgs: Type.Optional(Type.Integer({ examples: [9500] })),
    in_bytes: Type.Optional(Type.Integer({ examples: [1048576] })),
    out_bytes: Type.Optional(Type.Integer({ examples: [972800] })),
  },
  { ref: 'VarzResponse' },
)

export type VarzResponse = Static<typeof VarzResponseSchema>

export const LoginRequestSchema = Type.Object(
  {
    username: Type.String({ examples: ['admin'] }),
    password: Type.String({ examples: ['password123'] }),
  },
  { ref: 'LoginRequest' },
)

export type LoginRequest = Static<typeof LoginRequestSchema>

export const LoginResponseSchema = Type.Object(
  {
    token: Type.Optional(Type.String({ examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'] })),
    expire: Type.Optional(Type.Integer({ examples: [1640995200] })),
  },
  { ref: 'LoginResponse' },
)

export type LoginResponse = Static<typeof LoginResponseSchema>

export const BlacklistRequestSchema = Type.Object(
  {
    channel_id: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'Channel ID. Cannot be empty or contain special characters.',
      examples: ['group123'],
    }),
    channel_type: Type.Integer({
      minimum: 1,
      maximum: 255,
      description: 'Channel type. Cannot be 0. (1=person, 2=group, etc.)',
      examples: [2],
    }),
    uids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of user IDs to add/remove from blacklist. Required for add/remove operations, optional for set operation.',
        examples: [['user1', 'user2', 'user3']],
      }),
    ),
  },
  {
    ref: 'BlacklistRequest',
    description:
      'Request to manage channel blacklist. For blacklist_set operation, uids can be empty to clear the entire blacklist.',
    examples: [
      { channel_id: 'group123', channel_type: 2, uids: ['user1', 'user2'] },
      { channel_id: 'group123', channel_type: 2, uids: ['user1', 'user2', 'user3'] },
      { channel_id: 'group123', channel_type: 2, uids: [] },
    ],
  },
)

export type BlacklistRequest = Static<typeof BlacklistRequestSchema>

export const WhitelistRequestSchema = Type.Object(
  {
    channel_id: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'Channel ID. Cannot be empty or contain special characters.',
      examples: ['group123'],
    }),
    channel_type: Type.Integer({
      minimum: 1,
      maximum: 255,
      description: 'Channel type. Cannot be 0. (1=person, 2=group, etc.)',
      examples: [2],
    }),
    uids: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of user IDs to add/remove from whitelist. Required for add/remove operations, optional for set operation.',
        examples: [['user1', 'user2', 'user3']],
      }),
    ),
  },
  {
    ref: 'WhitelistRequest',
    description:
      'Request to manage channel whitelist. For whitelist_set operation, uids can be empty to clear the entire whitelist.',
    examples: [
      { channel_id: 'group123', channel_type: 2, uids: ['user1', 'user2'] },
      { channel_id: 'group123', channel_type: 2, uids: ['user1', 'user2', 'user3'] },
      { channel_id: 'group123', channel_type: 2, uids: [] },
    ],
  },
)

export type WhitelistRequest = Static<typeof WhitelistRequestSchema>

export const MigrateResultResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union([Type.Literal('running'), Type.Literal('completed'), Type.Literal('migrated')], {
        examples: ['completed'],
      }),
    ),
    step: Type.Optional(Type.String({ examples: ['message'] })),
    last_err: Type.Optional(Type.Union([Type.String({ examples: [null] }), Type.Null()])),
    try_count: Type.Optional(Type.Integer({ examples: [1] })),
  },
  { ref: 'MigrateResultResponse' },
)

export type MigrateResultResponse = Static<typeof MigrateResultResponseSchema>

export const ChannelMessageSyncRequestSchema = Type.Object(
  {
    login_uid: Type.String({ description: 'Current logged in user ID', examples: ['user123'] }),
    channel_id: Type.String({ description: 'Channel ID', examples: ['channel456'] }),
    channel_type: Type.Union([Type.Literal(1), Type.Literal(2)], {
      description: 'Channel type (1=person, 2=group)',
    }),
    start_message_seq: Type.Optional(
      Type.Integer({ description: 'Start message sequence (inclusive)', examples: [100] }),
    ),
    end_message_seq: Type.Optional(
      Type.Integer({ description: 'End message sequence (exclusive)', examples: [200] }),
    ),
    limit: Type.Optional(
      Type.Integer({
        maximum: 10000,
        description: 'Maximum number of messages to return',
        examples: [50],
      }),
    ),
    pull_mode: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], { description: 'Pull mode (0=down, 1=up)' }),
    ),
    event_summary_mode: Type.Optional(
      Type.Union([Type.Literal('basic'), Type.Literal('full')], {
        description:
          'Event summary mode for stream messages (`basic` or `full`). `full` includes snapshot payload.',
        examples: ['full'],
        default: 'full',
      }),
    ),
  },
  { ref: 'ChannelMessageSyncRequest' },
)

export type ChannelMessageSyncRequest = Static<typeof ChannelMessageSyncRequestSchema>

export const ChannelMessageSyncResponseSchema = Type.Object(
  {
    start_message_seq: Type.Optional(
      Type.Integer({ description: 'Start message sequence', examples: [100] }),
    ),
    end_message_seq: Type.Optional(
      Type.Integer({ description: 'End message sequence', examples: [200] }),
    ),
    more: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'Whether there are more messages (1=yes, 0=no)',
      }),
    ),
    messages: Type.Optional(Type.Array(MessageResponseSchema)),
  },
  { ref: 'ChannelMessageSyncResponse' },
)

export type ChannelMessageSyncResponse = Static<typeof ChannelMessageSyncResponseSchema>

export const TagResponseSchema = Type.Object(
  {
    tag: Type.Optional(Type.String({ description: 'Tag name', examples: ['important'] })),
    count: Type.Optional(
      Type.Integer({ description: 'Number of items with this tag', examples: [42] }),
    ),
  },
  { ref: 'TagResponse' },
)

export type TagResponse = Static<typeof TagResponseSchema>

export const TagRemoveRequestSchema = Type.Object(
  { tag: Type.String({ description: 'Tag name to remove', examples: ['obsolete'] }) },
  { ref: 'TagRemoveRequest' },
)

export type TagRemoveRequest = Static<typeof TagRemoveRequestSchema>

export const ManagerLoginRequestSchema = Type.Object(
  {
    username: Type.String({ description: 'Manager username', examples: ['admin'] }),
    password: Type.String({ description: 'Manager password', examples: ['password123'] }),
  },
  { ref: 'ManagerLoginRequest' },
)

export type ManagerLoginRequest = Static<typeof ManagerLoginRequestSchema>

export const ManagerLoginResponseSchema = Type.Object(
  {
    token: Type.Optional(
      Type.String({
        description: 'Authentication token',
        examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'],
      }),
    ),
    expires_in: Type.Optional(
      Type.Integer({ description: 'Token expiration time in seconds', examples: [3600] }),
    ),
  },
  { ref: 'ManagerLoginResponse' },
)

export type ManagerLoginResponse = Static<typeof ManagerLoginResponseSchema>

export const SystemSettingsResponseSchema = Type.Object(
  {
    logger: Type.Optional(
      Type.Object({
        trace_on: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1)], {
            description: 'Whether tracing is enabled (1=yes, 0=no)',
          }),
        ),
        loki_on: Type.Optional(
          Type.Union([Type.Literal(0), Type.Literal(1)], {
            description: 'Whether Loki logging is enabled (1=yes, 0=no)',
          }),
        ),
      }),
    ),
    prometheus_on: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'Whether Prometheus metrics are enabled (1=yes, 0=no)',
      }),
    ),
    stress_on: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'Whether stress testing is enabled (1=yes, 0=no)',
      }),
    ),
  },
  { ref: 'SystemSettingsResponse' },
)

export type SystemSettingsResponse = Static<typeof SystemSettingsResponseSchema>

export const MessageSyncRequestSchema = Type.Object(
  {
    uid: Type.String({ description: 'User ID', examples: ['user123'] }),
    message_seq: Type.Optional(
      Type.Integer({
        description: "Client's maximum message sequence number for incremental sync",
        examples: [12345],
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description: 'Maximum number of messages to sync',
        examples: [200],
        default: 200,
      }),
    ),
  },
  { ref: 'MessageSyncRequest' },
)

export type MessageSyncRequest = Static<typeof MessageSyncRequestSchema>

export const MessageSyncAckRequestSchema = Type.Object(
  {
    uid: Type.String({ description: 'User ID', examples: ['user123'] }),
    last_message_seq: Type.Integer({
      description: 'Last message sequence number acknowledged',
      examples: [12345],
    }),
  },
  { ref: 'MessageSyncAckRequest' },
)

export type MessageSyncAckRequest = Static<typeof MessageSyncAckRequestSchema>

export const SetUnreadRequestSchema = Type.Object(
  {
    uid: Type.String({ description: 'User ID', examples: ['user123'] }),
    channel_id: Type.String({ description: 'Channel ID', examples: ['channel456'] }),
    channel_type: Type.Union([Type.Literal(1), Type.Literal(2)], {
      description: 'Channel type (1=person, 2=group)',
    }),
    unread: Type.Integer({
      description: 'Maximum unread count; the stored read_seq never moves backward',
      examples: [5],
    }),
  },
  { ref: 'SetUnreadRequest' },
)

export type SetUnreadRequest = Static<typeof SetUnreadRequestSchema>

export const DeleteConversationRequestSchema = Type.Object(
  {
    uid: Type.String({ description: 'User ID', examples: ['user123'] }),
    channel_id: Type.String({ description: 'Channel ID', examples: ['channel456'] }),
    channel_type: Type.Union([Type.Literal(1), Type.Literal(2)], {
      description: 'Channel type (1=person, 2=group)',
    }),
  },
  { ref: 'DeleteConversationRequest' },
)

export type DeleteConversationRequest = Static<typeof DeleteConversationRequestSchema>

export const ChannelResponseSchema = Type.Object(
  {
    channel_id: Type.Optional(Type.String({ description: 'Channel ID', examples: ['channel456'] })),
    channel_type: Type.Optional(Type.Integer({ description: 'Channel type', examples: [2] })),
    large: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'Whether channel is large (1=yes, 0=no)',
      }),
    ),
    ban: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'Whether channel is banned (1=yes, 0=no)',
      }),
    ),
    disband: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'Whether channel is disbanded (1=yes, 0=no)',
      }),
    ),
  },
  { ref: 'ChannelResponse' },
)

export type ChannelResponse = Static<typeof ChannelResponseSchema>

export const TmpChannelSubscriberSetRequestSchema = Type.Object(
  {
    channel_id: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'Temporary channel ID. Cannot contain special characters.',
      examples: ['tmp_channel_123'],
    }),
    uids: Type.Array(Type.String(), {
      minItems: 1,
      description: 'List of user IDs to set as subscribers for the temporary channel',
      examples: [['user1', 'user2', 'user3']],
    }),
  },
  {
    ref: 'TmpChannelSubscriberSetRequest',
    description:
      'Request to set subscribers for a temporary channel. Used for internal cluster communication.',
  },
)

export type TmpChannelSubscriberSetRequest = Static<typeof TmpChannelSubscriberSetRequestSchema>

export const UpdatePluginNoRequestSchema = Type.Object(
  {
    uid: Type.String({ description: 'User ID', examples: ['user123'] }),
    plugin_no: Type.String({ description: 'Plugin number', examples: ['plugin_001'] }),
  },
  { ref: 'UpdatePluginNoRequest' },
)

export type UpdatePluginNoRequest = Static<typeof UpdatePluginNoRequestSchema>

export const EventAppendRequestSchema = Type.Object(
  {
    channel_id: Type.String({
      description: "Channel ID. For person-to-person channels, this is the peer's UID.",
      examples: ['user_002'],
    }),
    channel_type: Type.Integer({
      description: 'Channel type. 1 = person-to-person, 2 = group.',
      examples: [1],
    }),
    from_uid: Type.Optional(
      Type.String({
        description:
          'Sender UID. Auto-filled from cache if the anchor message was sent with `is_stream: 1` on the same node. Defaults to system UID if both cache miss and omitted.',
        examples: ['user_001'],
      }),
    ),
    message_id: Type.Optional(
      Type.Integer({
        description:
          'Message ID of the anchor message, used for online push correlation. Auto-filled from cache if the anchor message was sent with `is_stream: 1` on the same node.',
        examples: [123456789],
      }),
    ),
    client_msg_no: Type.String({
      description: 'Client message number of the anchor message. The message must already exist.',
      examples: ['550e8400-e29b-41d4-a716-446655440000'],
    }),
    event_id: Type.String({
      description:
        'Unique event identifier. Used for idempotency on persisted events (terminal events like stream.close / stream.error / stream.cancel).',
      examples: ['evt_abc123'],
    }),
    event_type: Type.String({
      description:
        'Event type. Case-insensitive. `stream.delta` uses in-memory fast path; other event types are persisted.',
      examples: ['stream.delta'],
    }),
    event_key: Type.Optional(
      Type.String({
        description:
          'Event key for partitioning multiple event lanes within the same message. Defaults to `main`.',
        examples: ['main'],
        default: 'main',
      }),
    ),
    visibility: Type.Optional(
      Type.Union([Type.Literal('public'), Type.Literal('private'), Type.Literal('restricted')], {
        description: 'Event visibility.',
        examples: ['public'],
      }),
    ),
    occurred_at: Type.Optional(
      Type.Integer({
        description:
          'Event timestamp in milliseconds since epoch. Auto-filled with current time if omitted.',
        examples: [1709827200000],
      }),
    ),
    payload: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Event payload. Structure depends on event_type. For text deltas: `{"kind":"text","delta":"..."}`. For close: `{"end_reason":0}`. For error: `{"error":"..."}`. For non-text deltas: any JSON object.',
          examples: [{ kind: 'text', delta: 'Hello' }],
        },
      ),
    ),
    headers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Optional key-value headers attached to the event.',
      }),
    ),
  },
  { ref: 'EventAppendRequest', description: "Append an event to a message's event stream." },
)

export type EventAppendRequest = Static<typeof EventAppendRequestSchema>

export const EventAppendResponseSchema = Type.Object(
  {
    client_msg_no: Type.Optional(
      Type.String({
        description: 'Client message number.',
        examples: ['550e8400-e29b-41d4-a716-446655440000'],
      }),
    ),
    event_key: Type.Optional(
      Type.String({
        description: 'Normalized event key (e.g. empty -> `main`).',
        examples: ['main'],
      }),
    ),
    event_id: Type.Optional(
      Type.String({ description: 'Event ID echoed back.', examples: ['evt_abc123'] }),
    ),
    msg_event_seq: Type.Optional(
      Type.Integer({
        description:
          'Message-level event sequence number. For delta events (cache path), this is the last persisted seq. For persisted events, this is the newly allocated seq.',
        examples: [5],
      }),
    ),
    stream_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('open'),
          Type.Literal('closed'),
          Type.Literal('error'),
          Type.Literal('cancelled'),
        ],
        { description: 'Current event-key status after applying this event.', examples: ['open'] },
      ),
    ),
    channel_id: Type.Optional(
      Type.String({
        description: 'Channel ID (original, not fakeChannelID).',
        examples: ['user_002'],
      }),
    ),
    channel_type: Type.Optional(Type.Integer({ description: 'Channel type.', examples: [1] })),
    from_uid: Type.Optional(Type.String({ description: 'Sender UID.', examples: ['user_001'] })),
  },
  { ref: 'EventAppendResponse' },
)

export type EventAppendResponse = Static<typeof EventAppendResponseSchema>

export const EventSyncRequestSchema = Type.Object(
  {
    channel_id: Type.String({ description: 'Channel ID.', examples: ['user_002'] }),
    channel_type: Type.Integer({
      description: 'Channel type. 1 = person, 2 = group.',
      examples: [1],
    }),
    from_uid: Type.Optional(
      Type.String({
        description:
          'Sender UID. Required for person-to-person channels to compute the internal channel ID.',
        examples: ['user_001'],
      }),
    ),
    client_msg_no: Type.String({
      description: 'Client message number to sync events for.',
      examples: ['550e8400-e29b-41d4-a716-446655440000'],
    }),
    event_key: Type.Optional(
      Type.String({
        description:
          'Optional event_key filter. If set, only projected state for this event key is returned.',
        examples: ['main'],
      }),
    ),
    from_msg_event_seq: Type.Optional(
      Type.Integer({
        description:
          'Cursor: only return events with `msg_event_seq > from_msg_event_seq`. Use 0 to fetch from the beginning.',
        examples: [0],
        default: 0,
      }),
    ),
    limit: Type.Optional(
      Type.Integer({
        maximum: 2000,
        description: 'Maximum number of events to return. Default 200, max 2000.',
        examples: [50],
        default: 200,
      }),
    ),
    include_private: Type.Optional(
      Type.Integer({
        description:
          'Set to 1 to include events with `private` or `restricted` visibility. Default 0 (exclude).',
        examples: [0],
        default: 0,
      }),
    ),
  },
  { ref: 'EventSyncRequest', description: 'Sync events for a specific message.' },
)

export type EventSyncRequest = Static<typeof EventSyncRequestSchema>

export const EventSyncItemSchema = Type.Object(
  {
    msg_event_seq: Type.Optional(
      Type.Integer({ description: 'Event sequence number.', examples: [3] }),
    ),
    event_id: Type.Optional(
      Type.String({
        description: 'Last event ID applied to this event key.',
        examples: ['evt_close_1'],
      }),
    ),
    event_key: Type.Optional(
      Type.String({ description: 'Event key identifier.', examples: ['main'] }),
    ),
    event_type: Type.Optional(
      Type.String({
        description: 'Last event type applied to this event key.',
        examples: ['stream.close'],
      }),
    ),
    visibility: Type.Optional(
      Type.String({ description: 'Visibility of the last event.', examples: ['public'] }),
    ),
    occurred_at: Type.Optional(
      Type.Integer({
        description: 'Timestamp of the last event in milliseconds.',
        examples: [1709827200000],
      }),
    ),
    payload: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Projected payload/snapshot. For text streams, typically `{"kind":"text","text":"..."}`.',
        },
      ),
    ),
  },
  {
    ref: 'EventSyncItem',
    description:
      'Projected event state built from stored message-event state, not the raw append log.',
  },
)

export type EventSyncItem = Static<typeof EventSyncItemSchema>

export const EventSyncResponseSchema = Type.Object(
  {
    client_msg_no: Type.Optional(
      Type.String({
        description: 'Echoed client message number.',
        examples: ['550e8400-e29b-41d4-a716-446655440000'],
      }),
    ),
    from_msg_event_seq: Type.Optional(
      Type.Integer({ description: 'The cursor that was passed in the request.', examples: [0] }),
    ),
    next_msg_event_seq: Type.Optional(
      Type.Integer({
        description:
          'Cursor for the next page. Pass this as `from_msg_event_seq` in the next request.',
        examples: [5],
      }),
    ),
    more: Type.Optional(
      Type.Integer({
        description: '1 if there are more events beyond this page, 0 otherwise.',
        examples: [0],
      }),
    ),
    filtered_by_event_key: Type.Optional(
      Type.String({
        description: 'The event_key filter applied, empty string if no filter.',
        examples: [''],
      }),
    ),
    events: Type.Optional(
      Type.Array(EventSyncItemSchema, {
        description: 'List of projected event states, ordered by msg_event_seq ascending.',
      }),
    ),
  },
  { ref: 'EventSyncResponse' },
)

export type EventSyncResponse = Static<typeof EventSyncResponseSchema>

export const ErrorResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Error message', examples: ['Invalid request'] }),
    ),
    message: Type.Optional(
      Type.String({
        description: 'Detailed error description',
        examples: ['The provided parameters are invalid'],
      }),
    ),
  },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>
