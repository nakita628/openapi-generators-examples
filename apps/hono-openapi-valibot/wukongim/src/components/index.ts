import * as v from 'valibot'

export const IMAddressResponseSchema = v.pipe(
  v.partial(
    v.object({
      tcp_addr: v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1:5100'] })),
      ws_addr: v.pipe(v.string(), v.metadata({ examples: ['ws://127.0.0.1:5200'] })),
      wss_addr: v.pipe(v.string(), v.metadata({ examples: ['wss://127.0.0.1:5300'] })),
    }),
  ),
  v.metadata({ ref: 'IMAddressResponse' }),
)

export type IMAddressResponse = v.InferOutput<typeof IMAddressResponseSchema>

export const BatchIMAddressResponseSchema = v.pipe(
  v.partial(
    v.object({
      uids: v.array(v.string()),
      tcp_addr: v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1:5100'] })),
      ws_addr: v.pipe(v.string(), v.metadata({ examples: ['ws://127.0.0.1:5200'] })),
      wss_addr: v.pipe(v.string(), v.metadata({ examples: ['wss://127.0.0.1:5300'] })),
    }),
  ),
  v.metadata({ ref: 'BatchIMAddressResponse' }),
)

export type BatchIMAddressResponse = v.InferOutput<typeof BatchIMAddressResponseSchema>

export const UpdateTokenRequestSchema = v.pipe(
  v.object({
    uid: v.pipe(v.string(), v.metadata({ examples: ['user123'] })),
    token: v.pipe(v.string(), v.metadata({ examples: ['new_auth_token_here'] })),
    device_flag: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
    device_level: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    ),
  }),
  v.metadata({ ref: 'UpdateTokenRequest' }),
)

export type UpdateTokenRequest = v.InferOutput<typeof UpdateTokenRequestSchema>

export const DeviceQuitRequestSchema = v.pipe(
  v.object({
    uid: v.pipe(v.string(), v.metadata({ examples: ['user123'] })),
    device_flag: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
  }),
  v.metadata({ ref: 'DeviceQuitRequest' }),
)

export type DeviceQuitRequest = v.InferOutput<typeof DeviceQuitRequestSchema>

export const OnlineStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      uid: v.pipe(v.string(), v.metadata({ examples: ['user123'] })),
      online: v.pipe(v.union([v.literal(0), v.literal(1)]), v.metadata({ examples: [1] })),
      device_flag: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
  v.metadata({ ref: 'OnlineStatusResponse' }),
)

export type OnlineStatusResponse = v.InferOutput<typeof OnlineStatusResponseSchema>

export const SystemUidsRequestSchema = v.pipe(
  v.object({
    uids: v.pipe(v.array(v.string()), v.metadata({ examples: [['system', 'admin', 'bot']] })),
  }),
  v.metadata({ ref: 'SystemUidsRequest' }),
)

export type SystemUidsRequest = v.InferOutput<typeof SystemUidsRequestSchema>

export const SuccessResponseSchema = v.pipe(
  v.partial(v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) })),
  v.metadata({ ref: 'SuccessResponse' }),
)

export type SuccessResponse = v.InferOutput<typeof SuccessResponseSchema>

export const ConnectionRequestSchema = v.pipe(
  v.object({
    uid: v.pipe(v.string(), v.metadata({ examples: ['user123'] })),
    conn_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [12345] }),
    ),
    node_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    op_node_id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
  }),
  v.metadata({ ref: 'ConnectionRequest' }),
)

export type ConnectionRequest = v.InferOutput<typeof ConnectionRequestSchema>

export const ChannelCreateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      channel_id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Channel ID. Cannot be empty or contain special characters.'),
        v.metadata({ examples: ['group123'] }),
      ),
      channel_type: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)),
        v.description('Channel type. Cannot be 0. (1=person, 2=group, etc.)'),
        v.metadata({ examples: [2] }),
      ),
      large: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description(
            "Whether it's a large group (0=no, 1=yes). Large groups have different performance characteristics.",
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      ban: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description(
            'Whether the channel is banned (0=no, 1=yes). Banned channels prevent all users from sending/receiving messages except system accounts.',
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      disband: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description(
            'Whether the channel is disbanded (0=no, 1=yes). Disbanded channels are marked as deleted.',
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      send_ban: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description(
            'Whether sending messages is banned (0=no, 1=yes). When enabled, all members cannot send messages but can receive them. For person channels, the user can receive but not send messages.',
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      allow_stranger: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description(
            'Whether to allow strangers to send messages (0=no, 1=yes). Currently only supported for person channels. When enabled, strangers can send messages to the user.',
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      reset: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description(
            'Whether to reset subscribers (0=no, 1=yes). When enabled, all existing subscribers will be removed before adding new ones.',
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      subscribers: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'List of initial subscriber user IDs. Not supported for person channels (channel_type=1).',
          ),
          v.metadata({ examples: [['user1', 'user2', 'user3']] }),
        ),
      ),
    }),
    v.description(
      'Request to create or update a channel with its basic information and initial subscribers.',
    ),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ChannelCreateRequest' }),
)

export type ChannelCreateRequest = v.InferOutput<typeof ChannelCreateRequestSchema>

export const ChannelInfoRequestSchema = v.pipe(
  v.pipe(
    v.object({
      channel_id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Channel ID. Cannot be empty.'),
        v.metadata({ examples: ['group123'] }),
      ),
      channel_type: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)),
        v.description('Channel type. Cannot be 0. (1=person, 2=group, etc.)'),
        v.metadata({ examples: [2] }),
      ),
      large: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description("Whether it's a large group (0=no, 1=yes)"),
          v.metadata({ examples: [0] }),
        ),
      ),
      ban: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description('Whether the channel is banned (0=no, 1=yes)'),
          v.metadata({ examples: [0] }),
        ),
      ),
      disband: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description('Whether the channel is disbanded (0=no, 1=yes)'),
          v.metadata({ examples: [0] }),
        ),
      ),
      send_ban: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description('Whether sending messages is banned (0=no, 1=yes)'),
          v.metadata({ examples: [0] }),
        ),
      ),
      allow_stranger: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description(
            'Whether to allow strangers to send messages (0=no, 1=yes). Only supported for person channels.',
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
    }),
    v.description(
      'Request to update or add channel basic information without affecting subscribers.',
    ),
    v.metadata({
      examples: [
        { channel_id: 'group123', channel_type: 2, large: 1, ban: 0, send_ban: 0 },
        { channel_id: 'user123', channel_type: 1, allow_stranger: 1, send_ban: 0 },
      ],
    }),
  ),
  v.metadata({ ref: 'ChannelInfoRequest' }),
)

export type ChannelInfoRequest = v.InferOutput<typeof ChannelInfoRequestSchema>

export const ChannelRequestSchema = v.pipe(
  v.pipe(
    v.object({
      channel_id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Channel ID. Cannot be empty.'),
        v.metadata({ examples: ['group123'] }),
      ),
      channel_type: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)),
        v.description('Channel type (1=person, 2=group, etc.)'),
        v.metadata({ examples: [2] }),
      ),
    }),
    v.description('Generic channel request containing only channel_id and channel_type.'),
  ),
  v.metadata({ ref: 'ChannelRequest' }),
)

export type ChannelRequest = v.InferOutput<typeof ChannelRequestSchema>

export const ChannelDeleteRequestSchema = v.pipe(
  v.pipe(
    v.object({
      channel_id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Channel ID to delete. Cannot be empty.'),
        v.metadata({ examples: ['group123'] }),
      ),
      channel_type: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(255)),
        v.description('Channel type. Cannot be 1 (person channel). (2=group, etc.)'),
        v.metadata({ examples: [2] }),
      ),
    }),
    v.description(
      'Request to delete a channel. This will disband the channel and clear all messages. Not supported for person channels.',
    ),
  ),
  v.metadata({ ref: 'ChannelDeleteRequest' }),
)

export type ChannelDeleteRequest = v.InferOutput<typeof ChannelDeleteRequestSchema>

export const SubscriberAddRequestSchema = v.pipe(
  v.pipe(
    v.object({
      channel_id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Channel ID. Cannot be empty or contain special characters.'),
        v.metadata({ examples: ['group123'] }),
      ),
      channel_type: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
        v.description('Channel type. Defaults to 2 (group) if 0. Cannot be 1 (person channel).'),
        v.metadata({ examples: [2] }),
      ),
      reset: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description(
            'Whether to reset existing subscribers (0=no, 1=yes). When enabled, all existing subscribers will be removed before adding new ones.',
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      temp_subscriber: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description(
            'Whether these are temporary subscribers (0=no, 1=yes). Temporary subscribers are no longer supported in new versions.',
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      subscribers: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1)),
        v.description('List of user IDs to add as subscribers. Cannot be empty.'),
        v.metadata({ examples: [['user1', 'user2', 'user3']] }),
      ),
    }),
    v.description(
      "Request to add subscribers to a channel. Not supported for person channels. Will create the channel if it doesn't exist.",
    ),
    v.metadata({
      examples: [
        { channel_id: 'group123', channel_type: 2, reset: 0, subscribers: ['user4', 'user5'] },
        {
          channel_id: 'group123',
          channel_type: 2,
          reset: 1,
          subscribers: ['user1', 'user2', 'user3'],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'SubscriberAddRequest' }),
)

export type SubscriberAddRequest = v.InferOutput<typeof SubscriberAddRequestSchema>

export const SubscriberRemoveRequestSchema = v.pipe(
  v.pipe(
    v.object({
      channel_id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Channel ID. Cannot be empty or contain special characters.'),
        v.metadata({ examples: ['group123'] }),
      ),
      channel_type: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(255)),
        v.description('Channel type. Cannot be 1 (person channel). (2=group, etc.)'),
        v.metadata({ examples: [2] }),
      ),
      temp_subscriber: v.optional(
        v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description(
            'Whether these are temporary subscribers (0=no, 1=yes). Temporary subscribers are no longer supported in new versions.',
          ),
          v.metadata({ examples: [0] }),
        ),
      ),
      subscribers: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1)),
        v.description('List of user IDs to remove from subscribers. Cannot be empty.'),
        v.metadata({ examples: [['user1', 'user2', 'user3']] }),
      ),
    }),
    v.description(
      'Request to remove subscribers from a channel. Not supported for person channels. Will also delete their conversations.',
    ),
  ),
  v.metadata({ ref: 'SubscriberRemoveRequest' }),
)

export type SubscriberRemoveRequest = v.InferOutput<typeof SubscriberRemoveRequestSchema>

export const MessageHeaderSchema = v.pipe(
  v.partial(
    v.object({
      no_persist: v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description('Whether message should not be persisted (0=persist, 1=no persist)'),
        v.metadata({ examples: [0] }),
      ),
      red_dot: v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description('Whether to show red dot notification (0=no, 1=yes)'),
        v.metadata({ examples: [1] }),
      ),
      sync_once: v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description('Whether message should be synced only once (0=no, 1=yes)'),
        v.metadata({ examples: [0] }),
      ),
    }),
  ),
  v.metadata({ ref: 'MessageHeader' }),
)

export type MessageHeader = v.InferOutput<typeof MessageHeaderSchema>

export const MessageSendRequestSchema = v.pipe(
  v.object({
    header: v.optional(MessageHeaderSchema),
    client_msg_no: v.optional(v.pipe(v.string(), v.metadata({ examples: ['client_msg_123'] }))),
    stream_no: v.optional(v.pipe(v.string(), v.metadata({ examples: ['stream_456'] }))),
    from_uid: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user123'] }))),
    channel_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['group123'] }))),
    channel_type: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
    ),
    expire: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Message expiration time in seconds'),
        v.metadata({ examples: [0] }),
      ),
    ),
    subscribers: v.optional(
      v.pipe(v.array(v.string()), v.description('Specific subscribers to send message to')),
    ),
    payload: v.pipe(
      v.string(),
      v.description('Base64 encoded message content'),
      v.metadata({ examples: ['SGVsbG8gV29ybGQ='] }),
    ),
    tag_key: v.optional(v.pipe(v.string(), v.metadata({ examples: ['important'] }))),
  }),
  v.metadata({ ref: 'MessageSendRequest' }),
)

export type MessageSendRequest = v.InferOutput<typeof MessageSendRequestSchema>

export const MessageSendResponseSchema = v.pipe(
  v.partial(
    v.object({
      message_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [123456789] }),
      ),
      message_seq: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1001] }),
      ),
      client_msg_no: v.pipe(v.string(), v.metadata({ examples: ['client_msg_123'] })),
    }),
  ),
  v.metadata({ ref: 'MessageSendResponse' }),
)

export type MessageSendResponse = v.InferOutput<typeof MessageSendResponseSchema>

export const MessageEventKeyMetaSchema = v.pipe(
  v.partial(
    v.object({
      event_key: v.pipe(
        v.string(),
        v.description('Event key identifier inside the message.'),
        v.metadata({ examples: ['main'] }),
      ),
      status: v.pipe(
        v.picklist(['open', 'closed', 'error', 'cancelled']),
        v.description('Current status of this event key projection.'),
        v.metadata({ examples: ['open'] }),
      ),
      last_msg_event_seq: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        v.description('Last msg_event_seq applied to this event key.'),
        v.metadata({ examples: [12] }),
      ),
      snapshot: v.pipe(
        v.nullable(v.any()),
        v.description('Optional merged snapshot payload (present in full summary mode).'),
      ),
      end_reason: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Terminal reason code for stream-like event types.'),
        v.metadata({ examples: [0] }),
      ),
      error: v.pipe(
        v.string(),
        v.description('Terminal error text for stream.error.'),
        v.metadata({ examples: [''] }),
      ),
    }),
  ),
  v.metadata({ ref: 'MessageEventKeyMeta' }),
)

export type MessageEventKeyMeta = v.InferOutput<typeof MessageEventKeyMetaSchema>

export const MessageEventMetaSchema = v.pipe(
  v.partial(
    v.object({
      has_events: v.pipe(
        v.boolean(),
        v.description('Whether this message has associated event states.'),
        v.metadata({ examples: [true] }),
      ),
      event_version: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        v.description('Version of event projection (currently equals last_msg_event_seq).'),
        v.metadata({ examples: [12] }),
      ),
      last_msg_event_seq: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        v.description('Largest msg_event_seq among all event keys.'),
        v.metadata({ examples: [12] }),
      ),
      event_key_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Count of event keys associated with this message.'),
        v.metadata({ examples: [2] }),
      ),
      open_event_key_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Count of event keys still in open state.'),
        v.metadata({ examples: [1] }),
      ),
      event_keys: v.array(MessageEventKeyMetaSchema),
    }),
  ),
  v.metadata({ ref: 'MessageEventMeta' }),
)

export type MessageEventMeta = v.InferOutput<typeof MessageEventMetaSchema>

export const MessageEventSyncHintSchema = v.pipe(
  v.partial(
    v.object({
      client_msg_no: v.pipe(
        v.string(),
        v.description('Anchor message client message number.'),
        v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
      ),
      from_msg_event_seq: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        v.description('Suggested cursor for `/message/eventsync`.'),
        v.metadata({ examples: [0] }),
      ),
    }),
  ),
  v.metadata({ ref: 'MessageEventSyncHint' }),
)

export type MessageEventSyncHint = v.InferOutput<typeof MessageEventSyncHintSchema>

export const MessageResponseSchema = v.pipe(
  v.partial(
    v.object({
      header: MessageHeaderSchema,
      setting: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Message setting flags.'),
        v.metadata({ examples: [0] }),
      ),
      message_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [123456789] }),
      ),
      message_idstr: v.pipe(
        v.string(),
        v.description('String representation of message_id.'),
        v.metadata({ examples: ['123456789'] }),
      ),
      message_seq: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        v.metadata({ examples: [1001] }),
      ),
      client_msg_no: v.pipe(v.string(), v.metadata({ examples: ['client_msg_123'] })),
      end: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Legacy stream end flag (1 means stream reached terminal state).'),
        v.metadata({ examples: [0] }),
      ),
      end_reason: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Legacy stream end reason code.'),
        v.metadata({ examples: [0] }),
      ),
      error: v.pipe(
        v.string(),
        v.description('Legacy stream error message.'),
        v.metadata({ examples: [''] }),
      ),
      stream_data: v.pipe(
        v.string(),
        v.description('Legacy merged stream data from main event_key snapshot.'),
      ),
      event_meta: MessageEventMetaSchema,
      event_sync_hint: MessageEventSyncHintSchema,
      from_uid: v.pipe(v.string(), v.metadata({ examples: ['user123'] })),
      channel_id: v.pipe(v.string(), v.metadata({ examples: ['group123'] })),
      channel_type: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
      topic: v.pipe(v.string(), v.metadata({ examples: ['topic_1'] })),
      expire: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
        v.metadata({ examples: [0] }),
      ),
      timestamp: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1640995200] }),
      ),
      payload: v.pipe(v.string(), v.metadata({ examples: ['SGVsbG8gV29ybGQ='] })),
    }),
  ),
  v.metadata({ ref: 'MessageResponse' }),
)

export type MessageResponse = v.InferOutput<typeof MessageResponseSchema>

export const MessagesSearchRequestSchema = v.pipe(
  v.object({
    message_ids: v.pipe(
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.metadata({ examples: [[123456789, 123456790, 123456791]] }),
    ),
  }),
  v.metadata({ ref: 'MessagesSearchRequest' }),
)

export type MessagesSearchRequest = v.InferOutput<typeof MessagesSearchRequestSchema>

export const MessageSearchRequestSchema = v.pipe(
  v.object({
    message_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [123456789] }),
    ),
  }),
  v.metadata({ ref: 'MessageSearchRequest' }),
)

export type MessageSearchRequest = v.InferOutput<typeof MessageSearchRequestSchema>

export const ClearUnreadRequestSchema = v.pipe(
  v.object({
    uid: v.pipe(v.string(), v.metadata({ examples: ['user123'] })),
    channel_id: v.pipe(v.string(), v.metadata({ examples: ['group123'] })),
    channel_type: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
  }),
  v.metadata({ ref: 'ClearUnreadRequest' }),
)

export type ClearUnreadRequest = v.InferOutput<typeof ClearUnreadRequestSchema>

export const ConversationListRequestSchema = v.pipe(
  v.object({
    uid: v.pipe(v.string(), v.description('User ID'), v.metadata({ examples: ['user123'] })),
    cursor: v.optional(v.pipe(v.string(), v.description('Opaque membership directory cursor'))),
    limit: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)),
        v.description('Maximum membership candidates scanned'),
      ),
    ),
    completed_coverage: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("Coverage timestamp from the client's last completed directory pass"),
      ),
    ),
  }),
  v.metadata({ ref: 'ConversationListRequest' }),
)

export type ConversationListRequest = v.InferOutput<typeof ConversationListRequestSchema>

export const LegacyConversationSyncRequestSchema = v.pipe(
  v.object({
    uid: v.pipe(v.string(), v.description('User ID'), v.metadata({ examples: ['user123'] })),
    version: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Legacy sync version. A positive value resumes from the effective read position when no channel cursor is supplied.',
        ),
      ),
    ),
    last_msg_seqs: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Legacy per-channel cursors encoded as channel_id:channel_type:last_message_seq entries separated by |.',
        ),
        v.metadata({ examples: ['group123:2:100|user456:1:20'] }),
      ),
    ),
    msg_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Maximum recent messages returned per conversation.'),
        v.metadata({ examples: [20] }),
      ),
    ),
    only_unread: v.optional(
      v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description(
          'Return unread conversations and channels explicitly present in last_msg_seqs.',
        ),
      ),
    ),
    exclude_channel_types: v.optional(
      v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description(
          'Legacy channel types to exclude unless explicitly present in last_msg_seqs.',
        ),
      ),
    ),
    page: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Legacy one-based page number. Zero disables pagination.'),
      ),
    ),
    page_size: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.maxValue(500)),
        v.description(
          'Legacy page size. Values at or below zero default to 100 when page is positive.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'LegacyConversationSyncRequest' }),
)

export type LegacyConversationSyncRequest = v.InferOutput<
  typeof LegacyConversationSyncRequestSchema
>

export const ConversationListKeySchema = v.pipe(
  v.object({
    channel_id: v.pipe(v.string(), v.metadata({ examples: ['group123'] })),
    channel_type: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
  }),
  v.metadata({ ref: 'ConversationListKey' }),
)

export type ConversationListKey = v.InferOutput<typeof ConversationListKeySchema>

export const ConversationLastMessageSchema = v.pipe(
  v.partial(
    v.object({
      message_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1001] }),
      ),
      message_idstr: v.pipe(v.string(), v.metadata({ examples: ['1001'] })),
      message_seq: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      from_uid: v.pipe(v.string(), v.metadata({ examples: ['user123'] })),
      client_msg_no: v.string(),
      server_timestamp_ms: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      payload: v.string(),
    }),
  ),
  v.metadata({ ref: 'ConversationLastMessage' }),
)

export type ConversationLastMessage = v.InferOutput<typeof ConversationLastMessageSchema>

export const ConversationListItemSchema = v.pipe(
  v.intersect([
    ConversationListKeySchema,
    v.partial(
      v.object({
        active_at: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        read_seq: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        deleted_to_seq: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        unread: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        last_message: v.nullable(ConversationLastMessageSchema),
      }),
    ),
  ]),
  v.metadata({ ref: 'ConversationListItem' }),
)

export type ConversationListItem = v.InferOutput<typeof ConversationListItemSchema>

export const ConversationListResponseSchema = v.pipe(
  v.object({
    conversations: v.array(ConversationListItemSchema),
    deletes: v.array(ConversationListKeySchema),
    next_cursor: v.optional(v.string()),
    done: v.boolean(),
    coverage: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    tombstones_retained_since: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    reset_required: v.boolean(),
  }),
  v.metadata({ ref: 'ConversationListResponse' }),
)

export type ConversationListResponse = v.InferOutput<typeof ConversationListResponseSchema>

export const LegacyConversationSyncItemSchema = v.pipe(
  v.object({
    channel_id: v.string(),
    channel_type: v.pipe(v.number(), v.integer()),
    unread: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
    ),
    timestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Last returned message timestamp in Unix seconds.'),
    ),
    last_msg_seq: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
    ),
    last_client_msg_no: v.string(),
    offset_msg_seq: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    readed_to_msg_seq: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(0n),
      v.maxValue(18446744073709551615n),
    ),
    version: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Last returned message timestamp expressed as Unix nanoseconds.'),
    ),
    recents: v.array(MessageResponseSchema),
  }),
  v.metadata({ ref: 'LegacyConversationSyncItem' }),
)

export type LegacyConversationSyncItem = v.InferOutput<typeof LegacyConversationSyncItemSchema>

export const ConnectionInfoSchema = v.pipe(
  v.partial(
    v.object({
      cid: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [12345] }),
      ),
      uid: v.pipe(v.string(), v.metadata({ examples: ['user123'] })),
      device_id: v.pipe(v.string(), v.metadata({ examples: ['device_456'] })),
      device_flag: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      uptime: v.pipe(v.string(), v.metadata({ examples: ['1h30m'] })),
      idle: v.pipe(v.string(), v.metadata({ examples: ['5m'] })),
      in_msgs: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [100] }),
      ),
      out_msgs: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [95] }),
      ),
      in_bytes: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [10240] }),
      ),
      out_bytes: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [9728] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ConnectionInfo' }),
)

export type ConnectionInfo = v.InferOutput<typeof ConnectionInfoSchema>

export const ConnzResponseSchema = v.pipe(
  v.partial(
    v.object({
      now: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: ['2023-01-01T12:00:00Z'] }),
      ),
      num_connections: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1000] })),
      total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1000] })),
      offset: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
      limit: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
      connections: v.array(ConnectionInfoSchema),
    }),
  ),
  v.metadata({ ref: 'ConnzResponse' }),
)

export type ConnzResponse = v.InferOutput<typeof ConnzResponseSchema>

export const VarzResponseSchema = v.pipe(
  v.partial(
    v.object({
      server_id: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      server_name: v.pipe(v.string(), v.metadata({ examples: ['WuKongIM'] })),
      version: v.pipe(v.string(), v.metadata({ examples: ['2.0.0'] })),
      connections: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1000] })),
      uptime: v.pipe(v.string(), v.metadata({ examples: ['24h30m'] })),
      cpu: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [15.5] }),
      ),
      mem: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [536870912] }),
      ),
      in_msgs: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [10000] }),
      ),
      out_msgs: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [9500] }),
      ),
      in_bytes: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1048576] }),
      ),
      out_bytes: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [972800] }),
      ),
    }),
  ),
  v.metadata({ ref: 'VarzResponse' }),
)

export type VarzResponse = v.InferOutput<typeof VarzResponseSchema>

export const LoginRequestSchema = v.pipe(
  v.object({
    username: v.pipe(v.string(), v.metadata({ examples: ['admin'] })),
    password: v.pipe(v.string(), v.metadata({ examples: ['password123'] })),
  }),
  v.metadata({ ref: 'LoginRequest' }),
)

export type LoginRequest = v.InferOutput<typeof LoginRequestSchema>

export const LoginResponseSchema = v.pipe(
  v.partial(
    v.object({
      token: v.pipe(
        v.string(),
        v.metadata({ examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'] }),
      ),
      expire: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1640995200] }),
      ),
    }),
  ),
  v.metadata({ ref: 'LoginResponse' }),
)

export type LoginResponse = v.InferOutput<typeof LoginResponseSchema>

export const BlacklistRequestSchema = v.pipe(
  v.pipe(
    v.object({
      channel_id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Channel ID. Cannot be empty or contain special characters.'),
        v.metadata({ examples: ['group123'] }),
      ),
      channel_type: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)),
        v.description('Channel type. Cannot be 0. (1=person, 2=group, etc.)'),
        v.metadata({ examples: [2] }),
      ),
      uids: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'List of user IDs to add/remove from blacklist. Required for add/remove operations, optional for set operation.',
          ),
          v.metadata({ examples: [['user1', 'user2', 'user3']] }),
        ),
      ),
    }),
    v.description(
      'Request to manage channel blacklist. For blacklist_set operation, uids can be empty to clear the entire blacklist.',
    ),
    v.metadata({
      examples: [
        { channel_id: 'group123', channel_type: 2, uids: ['user1', 'user2'] },
        { channel_id: 'group123', channel_type: 2, uids: ['user1', 'user2', 'user3'] },
        { channel_id: 'group123', channel_type: 2, uids: [] },
      ],
    }),
  ),
  v.metadata({ ref: 'BlacklistRequest' }),
)

export type BlacklistRequest = v.InferOutput<typeof BlacklistRequestSchema>

export const WhitelistRequestSchema = v.pipe(
  v.pipe(
    v.object({
      channel_id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Channel ID. Cannot be empty or contain special characters.'),
        v.metadata({ examples: ['group123'] }),
      ),
      channel_type: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)),
        v.description('Channel type. Cannot be 0. (1=person, 2=group, etc.)'),
        v.metadata({ examples: [2] }),
      ),
      uids: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'List of user IDs to add/remove from whitelist. Required for add/remove operations, optional for set operation.',
          ),
          v.metadata({ examples: [['user1', 'user2', 'user3']] }),
        ),
      ),
    }),
    v.description(
      'Request to manage channel whitelist. For whitelist_set operation, uids can be empty to clear the entire whitelist.',
    ),
    v.metadata({
      examples: [
        { channel_id: 'group123', channel_type: 2, uids: ['user1', 'user2'] },
        { channel_id: 'group123', channel_type: 2, uids: ['user1', 'user2', 'user3'] },
        { channel_id: 'group123', channel_type: 2, uids: [] },
      ],
    }),
  ),
  v.metadata({ ref: 'WhitelistRequest' }),
)

export type WhitelistRequest = v.InferOutput<typeof WhitelistRequestSchema>

export const MigrateResultResponseSchema = v.pipe(
  v.partial(
    v.object({
      status: v.pipe(
        v.picklist(['running', 'completed', 'migrated']),
        v.metadata({ examples: ['completed'] }),
      ),
      step: v.pipe(v.string(), v.metadata({ examples: ['message'] })),
      last_err: v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] })),
      try_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    }),
  ),
  v.metadata({ ref: 'MigrateResultResponse' }),
)

export type MigrateResultResponse = v.InferOutput<typeof MigrateResultResponseSchema>

export const ChannelMessageSyncRequestSchema = v.pipe(
  v.object({
    login_uid: v.pipe(
      v.string(),
      v.description('Current logged in user ID'),
      v.metadata({ examples: ['user123'] }),
    ),
    channel_id: v.pipe(
      v.string(),
      v.description('Channel ID'),
      v.metadata({ examples: ['channel456'] }),
    ),
    channel_type: v.pipe(
      v.union([v.literal(1), v.literal(2)]),
      v.description('Channel type (1=person, 2=group)'),
    ),
    start_message_seq: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Start message sequence (inclusive)'),
        v.metadata({ examples: [100] }),
      ),
    ),
    end_message_seq: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('End message sequence (exclusive)'),
        v.metadata({ examples: [200] }),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.maxValue(10000)),
        v.description('Maximum number of messages to return'),
        v.metadata({ examples: [50] }),
      ),
    ),
    pull_mode: v.optional(
      v.pipe(v.union([v.literal(0), v.literal(1)]), v.description('Pull mode (0=down, 1=up)')),
    ),
    event_summary_mode: v.pipe(
      v.optional(v.picklist(['basic', 'full']), 'full'),
      v.description(
        'Event summary mode for stream messages (`basic` or `full`). `full` includes snapshot payload.',
      ),
      v.metadata({ examples: ['full'] }),
    ),
  }),
  v.metadata({ ref: 'ChannelMessageSyncRequest' }),
)

export type ChannelMessageSyncRequest = v.InferOutput<typeof ChannelMessageSyncRequestSchema>

export const ChannelMessageSyncResponseSchema = v.pipe(
  v.partial(
    v.object({
      start_message_seq: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Start message sequence'),
        v.metadata({ examples: [100] }),
      ),
      end_message_seq: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('End message sequence'),
        v.metadata({ examples: [200] }),
      ),
      more: v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description('Whether there are more messages (1=yes, 0=no)'),
      ),
      messages: v.array(MessageResponseSchema),
    }),
  ),
  v.metadata({ ref: 'ChannelMessageSyncResponse' }),
)

export type ChannelMessageSyncResponse = v.InferOutput<typeof ChannelMessageSyncResponseSchema>

export const TagResponseSchema = v.pipe(
  v.partial(
    v.object({
      tag: v.pipe(v.string(), v.description('Tag name'), v.metadata({ examples: ['important'] })),
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of items with this tag'),
        v.metadata({ examples: [42] }),
      ),
    }),
  ),
  v.metadata({ ref: 'TagResponse' }),
)

export type TagResponse = v.InferOutput<typeof TagResponseSchema>

export const TagRemoveRequestSchema = v.pipe(
  v.object({
    tag: v.pipe(
      v.string(),
      v.description('Tag name to remove'),
      v.metadata({ examples: ['obsolete'] }),
    ),
  }),
  v.metadata({ ref: 'TagRemoveRequest' }),
)

export type TagRemoveRequest = v.InferOutput<typeof TagRemoveRequestSchema>

export const ManagerLoginRequestSchema = v.pipe(
  v.object({
    username: v.pipe(
      v.string(),
      v.description('Manager username'),
      v.metadata({ examples: ['admin'] }),
    ),
    password: v.pipe(
      v.string(),
      v.description('Manager password'),
      v.metadata({ examples: ['password123'] }),
    ),
  }),
  v.metadata({ ref: 'ManagerLoginRequest' }),
)

export type ManagerLoginRequest = v.InferOutput<typeof ManagerLoginRequestSchema>

export const ManagerLoginResponseSchema = v.pipe(
  v.partial(
    v.object({
      token: v.pipe(
        v.string(),
        v.description('Authentication token'),
        v.metadata({ examples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'] }),
      ),
      expires_in: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Token expiration time in seconds'),
        v.metadata({ examples: [3600] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ManagerLoginResponse' }),
)

export type ManagerLoginResponse = v.InferOutput<typeof ManagerLoginResponseSchema>

export const SystemSettingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      logger: v.partial(
        v.object({
          trace_on: v.pipe(
            v.union([v.literal(0), v.literal(1)]),
            v.description('Whether tracing is enabled (1=yes, 0=no)'),
          ),
          loki_on: v.pipe(
            v.union([v.literal(0), v.literal(1)]),
            v.description('Whether Loki logging is enabled (1=yes, 0=no)'),
          ),
        }),
      ),
      prometheus_on: v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description('Whether Prometheus metrics are enabled (1=yes, 0=no)'),
      ),
      stress_on: v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description('Whether stress testing is enabled (1=yes, 0=no)'),
      ),
    }),
  ),
  v.metadata({ ref: 'SystemSettingsResponse' }),
)

export type SystemSettingsResponse = v.InferOutput<typeof SystemSettingsResponseSchema>

export const MessageSyncRequestSchema = v.pipe(
  v.object({
    uid: v.pipe(v.string(), v.description('User ID'), v.metadata({ examples: ['user123'] })),
    message_seq: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        v.description("Client's maximum message sequence number for incremental sync"),
        v.metadata({ examples: [12345] }),
      ),
    ),
    limit: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 200),
      v.description('Maximum number of messages to sync'),
      v.metadata({ examples: [200] }),
    ),
  }),
  v.metadata({ ref: 'MessageSyncRequest' }),
)

export type MessageSyncRequest = v.InferOutput<typeof MessageSyncRequestSchema>

export const MessageSyncAckRequestSchema = v.pipe(
  v.object({
    uid: v.pipe(v.string(), v.description('User ID'), v.metadata({ examples: ['user123'] })),
    last_message_seq: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Last message sequence number acknowledged'),
      v.metadata({ examples: [12345] }),
    ),
  }),
  v.metadata({ ref: 'MessageSyncAckRequest' }),
)

export type MessageSyncAckRequest = v.InferOutput<typeof MessageSyncAckRequestSchema>

export const SetUnreadRequestSchema = v.pipe(
  v.object({
    uid: v.pipe(v.string(), v.description('User ID'), v.metadata({ examples: ['user123'] })),
    channel_id: v.pipe(
      v.string(),
      v.description('Channel ID'),
      v.metadata({ examples: ['channel456'] }),
    ),
    channel_type: v.pipe(
      v.union([v.literal(1), v.literal(2)]),
      v.description('Channel type (1=person, 2=group)'),
    ),
    unread: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum unread count; the stored read_seq never moves backward'),
      v.metadata({ examples: [5] }),
    ),
  }),
  v.metadata({ ref: 'SetUnreadRequest' }),
)

export type SetUnreadRequest = v.InferOutput<typeof SetUnreadRequestSchema>

export const DeleteConversationRequestSchema = v.pipe(
  v.object({
    uid: v.pipe(v.string(), v.description('User ID'), v.metadata({ examples: ['user123'] })),
    channel_id: v.pipe(
      v.string(),
      v.description('Channel ID'),
      v.metadata({ examples: ['channel456'] }),
    ),
    channel_type: v.pipe(
      v.union([v.literal(1), v.literal(2)]),
      v.description('Channel type (1=person, 2=group)'),
    ),
  }),
  v.metadata({ ref: 'DeleteConversationRequest' }),
)

export type DeleteConversationRequest = v.InferOutput<typeof DeleteConversationRequestSchema>

export const ChannelResponseSchema = v.pipe(
  v.partial(
    v.object({
      channel_id: v.pipe(
        v.string(),
        v.description('Channel ID'),
        v.metadata({ examples: ['channel456'] }),
      ),
      channel_type: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Channel type'),
        v.metadata({ examples: [2] }),
      ),
      large: v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description('Whether channel is large (1=yes, 0=no)'),
      ),
      ban: v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description('Whether channel is banned (1=yes, 0=no)'),
      ),
      disband: v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description('Whether channel is disbanded (1=yes, 0=no)'),
      ),
    }),
  ),
  v.metadata({ ref: 'ChannelResponse' }),
)

export type ChannelResponse = v.InferOutput<typeof ChannelResponseSchema>

export const TmpChannelSubscriberSetRequestSchema = v.pipe(
  v.pipe(
    v.object({
      channel_id: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Temporary channel ID. Cannot contain special characters.'),
        v.metadata({ examples: ['tmp_channel_123'] }),
      ),
      uids: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1)),
        v.description('List of user IDs to set as subscribers for the temporary channel'),
        v.metadata({ examples: [['user1', 'user2', 'user3']] }),
      ),
    }),
    v.description(
      'Request to set subscribers for a temporary channel. Used for internal cluster communication.',
    ),
  ),
  v.metadata({ ref: 'TmpChannelSubscriberSetRequest' }),
)

export type TmpChannelSubscriberSetRequest = v.InferOutput<
  typeof TmpChannelSubscriberSetRequestSchema
>

export const UpdatePluginNoRequestSchema = v.pipe(
  v.object({
    uid: v.pipe(v.string(), v.description('User ID'), v.metadata({ examples: ['user123'] })),
    plugin_no: v.pipe(
      v.string(),
      v.description('Plugin number'),
      v.metadata({ examples: ['plugin_001'] }),
    ),
  }),
  v.metadata({ ref: 'UpdatePluginNoRequest' }),
)

export type UpdatePluginNoRequest = v.InferOutput<typeof UpdatePluginNoRequestSchema>

export const EventAppendRequestSchema = v.pipe(
  v.pipe(
    v.object({
      channel_id: v.pipe(
        v.string(),
        v.description("Channel ID. For person-to-person channels, this is the peer's UID."),
        v.metadata({ examples: ['user_002'] }),
      ),
      channel_type: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Channel type. 1 = person-to-person, 2 = group.'),
        v.metadata({ examples: [1] }),
      ),
      from_uid: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Sender UID. Auto-filled from cache if the anchor message was sent with `is_stream: 1` on the same node. Defaults to system UID if both cache miss and omitted.',
          ),
          v.metadata({ examples: ['user_001'] }),
        ),
      ),
      message_id: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Message ID of the anchor message, used for online push correlation. Auto-filled from cache if the anchor message was sent with `is_stream: 1` on the same node.',
          ),
          v.metadata({ examples: [123456789] }),
        ),
      ),
      client_msg_no: v.pipe(
        v.string(),
        v.description(
          'Client message number of the anchor message. The message must already exist.',
        ),
        v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
      ),
      event_id: v.pipe(
        v.string(),
        v.description(
          'Unique event identifier. Used for idempotency on persisted events (terminal events like stream.close / stream.error / stream.cancel).',
        ),
        v.metadata({ examples: ['evt_abc123'] }),
      ),
      event_type: v.pipe(
        v.string(),
        v.description(
          'Event type. Case-insensitive. `stream.delta` uses in-memory fast path; other event types are persisted.',
        ),
        v.metadata({ examples: ['stream.delta'] }),
      ),
      event_key: v.pipe(
        v.optional(v.string(), 'main'),
        v.description(
          'Event key for partitioning multiple event lanes within the same message. Defaults to `main`.',
        ),
        v.metadata({ examples: ['main'] }),
      ),
      visibility: v.optional(
        v.pipe(
          v.picklist(['public', 'private', 'restricted']),
          v.description('Event visibility.'),
          v.metadata({ examples: ['public'] }),
        ),
      ),
      occurred_at: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Event timestamp in milliseconds since epoch. Auto-filled with current time if omitted.',
          ),
          v.metadata({ examples: [1709827200000] }),
        ),
      ),
      payload: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'Event payload. Structure depends on event_type. For text deltas: `{"kind":"text","delta":"..."}`. For close: `{"end_reason":0}`. For error: `{"error":"..."}`. For non-text deltas: any JSON object.',
          ),
          v.metadata({ examples: [{ kind: 'text', delta: 'Hello' }] }),
        ),
      ),
      headers: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Optional key-value headers attached to the event.'),
        ),
      ),
    }),
    v.description("Append an event to a message's event stream."),
  ),
  v.metadata({ ref: 'EventAppendRequest' }),
)

export type EventAppendRequest = v.InferOutput<typeof EventAppendRequestSchema>

export const EventAppendResponseSchema = v.pipe(
  v.partial(
    v.object({
      client_msg_no: v.pipe(
        v.string(),
        v.description('Client message number.'),
        v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
      ),
      event_key: v.pipe(
        v.string(),
        v.description('Normalized event key (e.g. empty -> `main`).'),
        v.metadata({ examples: ['main'] }),
      ),
      event_id: v.pipe(
        v.string(),
        v.description('Event ID echoed back.'),
        v.metadata({ examples: ['evt_abc123'] }),
      ),
      msg_event_seq: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        v.description(
          'Message-level event sequence number. For delta events (cache path), this is the last persisted seq. For persisted events, this is the newly allocated seq.',
        ),
        v.metadata({ examples: [5] }),
      ),
      stream_status: v.pipe(
        v.picklist(['open', 'closed', 'error', 'cancelled']),
        v.description('Current event-key status after applying this event.'),
        v.metadata({ examples: ['open'] }),
      ),
      channel_id: v.pipe(
        v.string(),
        v.description('Channel ID (original, not fakeChannelID).'),
        v.metadata({ examples: ['user_002'] }),
      ),
      channel_type: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Channel type.'),
        v.metadata({ examples: [1] }),
      ),
      from_uid: v.pipe(
        v.string(),
        v.description('Sender UID.'),
        v.metadata({ examples: ['user_001'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'EventAppendResponse' }),
)

export type EventAppendResponse = v.InferOutput<typeof EventAppendResponseSchema>

export const EventSyncRequestSchema = v.pipe(
  v.pipe(
    v.object({
      channel_id: v.pipe(
        v.string(),
        v.description('Channel ID.'),
        v.metadata({ examples: ['user_002'] }),
      ),
      channel_type: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Channel type. 1 = person, 2 = group.'),
        v.metadata({ examples: [1] }),
      ),
      from_uid: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Sender UID. Required for person-to-person channels to compute the internal channel ID.',
          ),
          v.metadata({ examples: ['user_001'] }),
        ),
      ),
      client_msg_no: v.pipe(
        v.string(),
        v.description('Client message number to sync events for.'),
        v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
      ),
      event_key: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional event_key filter. If set, only projected state for this event key is returned.',
          ),
          v.metadata({ examples: ['main'] }),
        ),
      ),
      from_msg_event_seq: v.pipe(
        v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(0n),
            v.maxValue(18446744073709551615n),
          ),
          0n,
        ),
        v.description(
          'Cursor: only return events with `msg_event_seq > from_msg_event_seq`. Use 0 to fetch from the beginning.',
        ),
        v.metadata({ examples: [0] }),
      ),
      limit: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.maxValue(2000)), 200),
        v.description('Maximum number of events to return. Default 200, max 2000.'),
        v.metadata({ examples: [50] }),
      ),
      include_private: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 0),
        v.description(
          'Set to 1 to include events with `private` or `restricted` visibility. Default 0 (exclude).',
        ),
        v.metadata({ examples: [0] }),
      ),
    }),
    v.description('Sync events for a specific message.'),
  ),
  v.metadata({ ref: 'EventSyncRequest' }),
)

export type EventSyncRequest = v.InferOutput<typeof EventSyncRequestSchema>

export const EventSyncItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        msg_event_seq: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(0n),
            v.maxValue(18446744073709551615n),
          ),
          v.description('Event sequence number.'),
          v.metadata({ examples: [3] }),
        ),
        event_id: v.pipe(
          v.string(),
          v.description('Last event ID applied to this event key.'),
          v.metadata({ examples: ['evt_close_1'] }),
        ),
        event_key: v.pipe(
          v.string(),
          v.description('Event key identifier.'),
          v.metadata({ examples: ['main'] }),
        ),
        event_type: v.pipe(
          v.string(),
          v.description('Last event type applied to this event key.'),
          v.metadata({ examples: ['stream.close'] }),
        ),
        visibility: v.pipe(
          v.string(),
          v.description('Visibility of the last event.'),
          v.metadata({ examples: ['public'] }),
        ),
        occurred_at: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Timestamp of the last event in milliseconds.'),
          v.metadata({ examples: [1709827200000] }),
        ),
        payload: v.pipe(
          v.object({}),
          v.description(
            'Projected payload/snapshot. For text streams, typically `{"kind":"text","text":"..."}`.',
          ),
        ),
      }),
    ),
    v.description(
      'Projected event state built from stored message-event state, not the raw append log.',
    ),
  ),
  v.metadata({ ref: 'EventSyncItem' }),
)

export type EventSyncItem = v.InferOutput<typeof EventSyncItemSchema>

export const EventSyncResponseSchema = v.pipe(
  v.partial(
    v.object({
      client_msg_no: v.pipe(
        v.string(),
        v.description('Echoed client message number.'),
        v.metadata({ examples: ['550e8400-e29b-41d4-a716-446655440000'] }),
      ),
      from_msg_event_seq: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        v.description('The cursor that was passed in the request.'),
        v.metadata({ examples: [0] }),
      ),
      next_msg_event_seq: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        v.description(
          'Cursor for the next page. Pass this as `from_msg_event_seq` in the next request.',
        ),
        v.metadata({ examples: [5] }),
      ),
      more: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('1 if there are more events beyond this page, 0 otherwise.'),
        v.metadata({ examples: [0] }),
      ),
      filtered_by_event_key: v.pipe(
        v.string(),
        v.description('The event_key filter applied, empty string if no filter.'),
        v.metadata({ examples: [''] }),
      ),
      events: v.pipe(
        v.array(EventSyncItemSchema),
        v.description('List of projected event states, ordered by msg_event_seq ascending.'),
      ),
    }),
  ),
  v.metadata({ ref: 'EventSyncResponse' }),
)

export type EventSyncResponse = v.InferOutput<typeof EventSyncResponseSchema>

export const ErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      error: v.pipe(
        v.string(),
        v.description('Error message'),
        v.metadata({ examples: ['Invalid request'] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('Detailed error description'),
        v.metadata({ examples: ['The provided parameters are invalid'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>
