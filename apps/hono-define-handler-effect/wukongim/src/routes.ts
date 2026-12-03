import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const IMAddressResponseSchema = Schema.Struct({
  tcp_addr: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1:5100'] })),
  ws_addr: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['ws://127.0.0.1:5200'] }),
  ),
  wss_addr: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['wss://127.0.0.1:5300'] }),
  ),
})

export type IMAddressResponse = Schema.Schema.Type<typeof IMAddressResponseSchema>

export const BatchIMAddressResponseSchema = Schema.Struct({
  uids: Schema.optionalKey(Schema.Array(Schema.String)),
  tcp_addr: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['127.0.0.1:5100'] })),
  ws_addr: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['ws://127.0.0.1:5200'] }),
  ),
  wss_addr: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['wss://127.0.0.1:5300'] }),
  ),
})

export type BatchIMAddressResponse = Schema.Schema.Type<typeof BatchIMAddressResponseSchema>

export const UpdateTokenRequestSchema = Schema.Struct({
  uid: Schema.String.annotate({ jsonSchemaExamples: ['user123'] }),
  token: Schema.String.annotate({ jsonSchemaExamples: ['new_auth_token_here'] }),
  device_flag: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  device_level: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
})

export type UpdateTokenRequest = Schema.Schema.Type<typeof UpdateTokenRequestSchema>

export const DeviceQuitRequestSchema = Schema.Struct({
  uid: Schema.String.annotate({ jsonSchemaExamples: ['user123'] }),
  device_flag: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
})

export type DeviceQuitRequest = Schema.Schema.Type<typeof DeviceQuitRequestSchema>

export const OnlineStatusResponseSchema = Schema.Struct({
  uid: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user123'] })),
  online: Schema.optionalKey(Schema.Literals([0, 1]).annotate({ jsonSchemaExamples: [1] })),
  device_flag: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
})

export type OnlineStatusResponse = Schema.Schema.Type<typeof OnlineStatusResponseSchema>

export const SystemUidsRequestSchema = Schema.Struct({
  uids: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['system', 'admin', 'bot']] }),
})

export type SystemUidsRequest = Schema.Schema.Type<typeof SystemUidsRequestSchema>

export const SuccessResponseSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
})

export type SuccessResponse = Schema.Schema.Type<typeof SuccessResponseSchema>

export const ConnectionRequestSchema = Schema.Struct({
  uid: Schema.String.annotate({ jsonSchemaExamples: ['user123'] }),
  conn_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [12345] }),
  node_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1] }),
  ),
  op_node_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1] }),
  ),
})

export type ConnectionRequest = Schema.Schema.Type<typeof ConnectionRequestSchema>

export const ChannelCreateRequestSchema = Schema.Struct({
  channel_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description: 'Channel ID. Cannot be empty or contain special characters.',
    jsonSchemaExamples: ['group123'],
  }),
  channel_type: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(255),
  ).annotate({
    description: 'Channel type. Cannot be 0. (1=person, 2=group, etc.)',
    jsonSchemaExamples: [2],
  }),
  large: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        "Whether it's a large group (0=no, 1=yes). Large groups have different performance characteristics.",
      jsonSchemaExamples: [0],
    }),
  ),
  ban: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Whether the channel is banned (0=no, 1=yes). Banned channels prevent all users from sending/receiving messages except system accounts.',
      jsonSchemaExamples: [0],
    }),
  ),
  disband: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Whether the channel is disbanded (0=no, 1=yes). Disbanded channels are marked as deleted.',
      jsonSchemaExamples: [0],
    }),
  ),
  send_ban: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Whether sending messages is banned (0=no, 1=yes). When enabled, all members cannot send messages but can receive them. For person channels, the user can receive but not send messages.',
      jsonSchemaExamples: [0],
    }),
  ),
  allow_stranger: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Whether to allow strangers to send messages (0=no, 1=yes). Currently only supported for person channels. When enabled, strangers can send messages to the user.',
      jsonSchemaExamples: [0],
    }),
  ),
  reset: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Whether to reset subscribers (0=no, 1=yes). When enabled, all existing subscribers will be removed before adding new ones.',
      jsonSchemaExamples: [0],
    }),
  ),
  subscribers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of initial subscriber user IDs. Not supported for person channels (channel_type=1).',
      jsonSchemaExamples: [['user1', 'user2', 'user3']],
    }),
  ),
}).annotate({
  description:
    'Request to create or update a channel with its basic information and initial subscribers.',
  jsonSchemaExamples: [
    {
      channel_id: 'group123',
      channel_type: 2,
      large: 0,
      ban: 0,
      send_ban: 0,
      subscribers: ['user1', 'user2', 'user3'],
    },
    { channel_id: 'user123', channel_type: 1, allow_stranger: 1, send_ban: 0 },
    { channel_id: 'group123', channel_type: 2, reset: 1, subscribers: ['new_user1', 'new_user2'] },
  ],
})

export type ChannelCreateRequest = Schema.Schema.Type<typeof ChannelCreateRequestSchema>

export const ChannelInfoRequestSchema = Schema.Struct({
  channel_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'Channel ID. Cannot be empty.', jsonSchemaExamples: ['group123'] }),
  channel_type: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(255),
  ).annotate({
    description: 'Channel type. Cannot be 0. (1=person, 2=group, etc.)',
    jsonSchemaExamples: [2],
  }),
  large: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description: "Whether it's a large group (0=no, 1=yes)",
      jsonSchemaExamples: [0],
    }),
  ),
  ban: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description: 'Whether the channel is banned (0=no, 1=yes)',
      jsonSchemaExamples: [0],
    }),
  ),
  disband: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description: 'Whether the channel is disbanded (0=no, 1=yes)',
      jsonSchemaExamples: [0],
    }),
  ),
  send_ban: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description: 'Whether sending messages is banned (0=no, 1=yes)',
      jsonSchemaExamples: [0],
    }),
  ),
  allow_stranger: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Whether to allow strangers to send messages (0=no, 1=yes). Only supported for person channels.',
      jsonSchemaExamples: [0],
    }),
  ),
}).annotate({
  description: 'Request to update or add channel basic information without affecting subscribers.',
  jsonSchemaExamples: [
    { channel_id: 'group123', channel_type: 2, large: 1, ban: 0, send_ban: 0 },
    { channel_id: 'user123', channel_type: 1, allow_stranger: 1, send_ban: 0 },
  ],
})

export type ChannelInfoRequest = Schema.Schema.Type<typeof ChannelInfoRequestSchema>

export const ChannelRequestSchema = Schema.Struct({
  channel_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({ description: 'Channel ID. Cannot be empty.', jsonSchemaExamples: ['group123'] }),
  channel_type: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(255),
  ).annotate({ description: 'Channel type (1=person, 2=group, etc.)', jsonSchemaExamples: [2] }),
}).annotate({ description: 'Generic channel request containing only channel_id and channel_type.' })

export type ChannelRequest = Schema.Schema.Type<typeof ChannelRequestSchema>

export const ChannelDeleteRequestSchema = Schema.Struct({
  channel_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description: 'Channel ID to delete. Cannot be empty.',
    jsonSchemaExamples: ['group123'],
  }),
  channel_type: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(2),
    Schema.isLessThanOrEqualTo(255),
  ).annotate({
    description: 'Channel type. Cannot be 1 (person channel). (2=group, etc.)',
    jsonSchemaExamples: [2],
  }),
}).annotate({
  description:
    'Request to delete a channel. This will disband the channel and clear all messages. Not supported for person channels.',
})

export type ChannelDeleteRequest = Schema.Schema.Type<typeof ChannelDeleteRequestSchema>

export const SubscriberAddRequestSchema = Schema.Struct({
  channel_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description: 'Channel ID. Cannot be empty or contain special characters.',
    jsonSchemaExamples: ['group123'],
  }),
  channel_type: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(255),
  ).annotate({
    description: 'Channel type. Defaults to 2 (group) if 0. Cannot be 1 (person channel).',
    jsonSchemaExamples: [2],
  }),
  reset: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Whether to reset existing subscribers (0=no, 1=yes). When enabled, all existing subscribers will be removed before adding new ones.',
      jsonSchemaExamples: [0],
    }),
  ),
  temp_subscriber: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Whether these are temporary subscribers (0=no, 1=yes). Temporary subscribers are no longer supported in new versions.',
      jsonSchemaExamples: [0],
    }),
  ),
  subscribers: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({
      description: 'List of user IDs to add as subscribers. Cannot be empty.',
      jsonSchemaExamples: [['user1', 'user2', 'user3']],
    }),
}).annotate({
  description:
    "Request to add subscribers to a channel. Not supported for person channels. Will create the channel if it doesn't exist.",
  jsonSchemaExamples: [
    { channel_id: 'group123', channel_type: 2, reset: 0, subscribers: ['user4', 'user5'] },
    { channel_id: 'group123', channel_type: 2, reset: 1, subscribers: ['user1', 'user2', 'user3'] },
  ],
})

export type SubscriberAddRequest = Schema.Schema.Type<typeof SubscriberAddRequestSchema>

export const SubscriberRemoveRequestSchema = Schema.Struct({
  channel_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description: 'Channel ID. Cannot be empty or contain special characters.',
    jsonSchemaExamples: ['group123'],
  }),
  channel_type: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(2),
    Schema.isLessThanOrEqualTo(255),
  ).annotate({
    description: 'Channel type. Cannot be 1 (person channel). (2=group, etc.)',
    jsonSchemaExamples: [2],
  }),
  temp_subscriber: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Whether these are temporary subscribers (0=no, 1=yes). Temporary subscribers are no longer supported in new versions.',
      jsonSchemaExamples: [0],
    }),
  ),
  subscribers: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({
      description: 'List of user IDs to remove from subscribers. Cannot be empty.',
      jsonSchemaExamples: [['user1', 'user2', 'user3']],
    }),
}).annotate({
  description:
    'Request to remove subscribers from a channel. Not supported for person channels. Will also delete their conversations.',
})

export type SubscriberRemoveRequest = Schema.Schema.Type<typeof SubscriberRemoveRequestSchema>

export const MessageHeaderSchema = Schema.Struct({
  no_persist: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description: 'Whether message should not be persisted (0=persist, 1=no persist)',
      jsonSchemaExamples: [0],
    }),
  ),
  red_dot: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description: 'Whether to show red dot notification (0=no, 1=yes)',
      jsonSchemaExamples: [1],
    }),
  ),
  sync_once: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description: 'Whether message should be synced only once (0=no, 1=yes)',
      jsonSchemaExamples: [0],
    }),
  ),
})

export type MessageHeader = Schema.Schema.Type<typeof MessageHeaderSchema>

export const MessageSendRequestSchema = Schema.Struct({
  header: Schema.optionalKey(MessageHeaderSchema),
  client_msg_no: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['client_msg_123'] }),
  ),
  stream_no: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['stream_456'] })),
  from_uid: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user123'] })),
  channel_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['group123'] })),
  channel_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
  ),
  expire: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Message expiration time in seconds',
      jsonSchemaExamples: [0],
    }),
  ),
  subscribers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Specific subscribers to send message to',
    }),
  ),
  payload: Schema.String.annotate({
    description: 'Base64 encoded message content',
    jsonSchemaExamples: ['SGVsbG8gV29ybGQ='],
  }),
  tag_key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['important'] })),
})

export type MessageSendRequest = Schema.Schema.Type<typeof MessageSendRequestSchema>

export const MessageSendResponseSchema = Schema.Struct({
  message_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [123456789] }),
  ),
  message_seq: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1001] }),
  ),
  client_msg_no: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['client_msg_123'] }),
  ),
})

export type MessageSendResponse = Schema.Schema.Type<typeof MessageSendResponseSchema>

export const MessageEventKeyMetaSchema = Schema.Struct({
  event_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Event key identifier inside the message.',
      jsonSchemaExamples: ['main'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['open', 'closed', 'error', 'cancelled']).annotate({
      description: 'Current status of this event key projection.',
      jsonSchemaExamples: ['open'],
    }),
  ),
  last_msg_event_seq: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
      .annotate({
        description: 'Last msg_event_seq applied to this event key.',
        jsonSchemaExamples: [12],
      }),
  ),
  snapshot: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Optional merged snapshot payload (present in full summary mode).',
    }),
  ),
  end_reason: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Terminal reason code for stream-like event types.',
      jsonSchemaExamples: [0],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Terminal error text for stream.error.',
      jsonSchemaExamples: [''],
    }),
  ),
})

export type MessageEventKeyMeta = Schema.Schema.Type<typeof MessageEventKeyMetaSchema>

export const MessageEventMetaSchema = Schema.Struct({
  has_events: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this message has associated event states.',
      jsonSchemaExamples: [true],
    }),
  ),
  event_version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
      .annotate({
        description: 'Version of event projection (currently equals last_msg_event_seq).',
        jsonSchemaExamples: [12],
      }),
  ),
  last_msg_event_seq: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
      .annotate({
        description: 'Largest msg_event_seq among all event keys.',
        jsonSchemaExamples: [12],
      }),
  ),
  event_key_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Count of event keys associated with this message.',
      jsonSchemaExamples: [2],
    }),
  ),
  open_event_key_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Count of event keys still in open state.',
      jsonSchemaExamples: [1],
    }),
  ),
  event_keys: Schema.optionalKey(Schema.Array(MessageEventKeyMetaSchema)),
})

export type MessageEventMeta = Schema.Schema.Type<typeof MessageEventMetaSchema>

export const MessageEventSyncHintSchema = Schema.Struct({
  client_msg_no: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Anchor message client message number.',
      jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
    }),
  ),
  from_msg_event_seq: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
      .annotate({
        description: 'Suggested cursor for `/message/eventsync`.',
        jsonSchemaExamples: [0],
      }),
  ),
})

export type MessageEventSyncHint = Schema.Schema.Type<typeof MessageEventSyncHintSchema>

export const MessageResponseSchema = Schema.Struct({
  header: Schema.optionalKey(MessageHeaderSchema),
  setting: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Message setting flags.',
      jsonSchemaExamples: [0],
    }),
  ),
  message_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [123456789] }),
  ),
  message_idstr: Schema.optionalKey(
    Schema.String.annotate({
      description: 'String representation of message_id.',
      jsonSchemaExamples: ['123456789'],
    }),
  ),
  message_seq: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
      .annotate({ jsonSchemaExamples: [1001] }),
  ),
  client_msg_no: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['client_msg_123'] }),
  ),
  end: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Legacy stream end flag (1 means stream reached terminal state).',
      jsonSchemaExamples: [0],
    }),
  ),
  end_reason: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Legacy stream end reason code.',
      jsonSchemaExamples: [0],
    }),
  ),
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Legacy stream error message.',
      jsonSchemaExamples: [''],
    }),
  ),
  stream_data: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Legacy merged stream data from main event_key snapshot.',
    }),
  ),
  event_meta: Schema.optionalKey(MessageEventMetaSchema),
  event_sync_hint: Schema.optionalKey(MessageEventSyncHintSchema),
  from_uid: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user123'] })),
  channel_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['group123'] })),
  channel_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
  ),
  topic: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['topic_1'] })),
  expire: Schema.optionalKey(
    Schema.Number.check(Schema.isUint32()).annotate({ jsonSchemaExamples: [0] }),
  ),
  timestamp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [1640995200] }),
  ),
  payload: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['SGVsbG8gV29ybGQ='] })),
})

export type MessageResponse = Schema.Schema.Type<typeof MessageResponseSchema>

export const MessagesSearchRequestSchema = Schema.Struct({
  message_ids: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ).annotate({ jsonSchemaExamples: [[123456789, 123456790, 123456791]] }),
})

export type MessagesSearchRequest = Schema.Schema.Type<typeof MessagesSearchRequestSchema>

export const MessageSearchRequestSchema = Schema.Struct({
  message_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ jsonSchemaExamples: [123456789] }),
})

export type MessageSearchRequest = Schema.Schema.Type<typeof MessageSearchRequestSchema>

export const ClearUnreadRequestSchema = Schema.Struct({
  uid: Schema.String.annotate({ jsonSchemaExamples: ['user123'] }),
  channel_id: Schema.String.annotate({ jsonSchemaExamples: ['group123'] }),
  channel_type: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
})

export type ClearUnreadRequest = Schema.Schema.Type<typeof ClearUnreadRequestSchema>

export const ConversationListRequestSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'User ID', jsonSchemaExamples: ['user123'] }),
  cursor: Schema.optionalKey(
    Schema.String.annotate({ description: 'Opaque membership directory cursor' }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(200),
    ).annotate({ description: 'Maximum membership candidates scanned' }),
  ),
  completed_coverage: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: "Coverage timestamp from the client's last completed directory pass",
      }),
  ),
})

export type ConversationListRequest = Schema.Schema.Type<typeof ConversationListRequestSchema>

export const LegacyConversationSyncRequestSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'User ID', jsonSchemaExamples: ['user123'] }),
  version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Legacy sync version. A positive value resumes from the effective read position when no channel cursor is supplied.',
      }),
  ),
  last_msg_seqs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Legacy per-channel cursors encoded as channel_id:channel_type:last_message_seq entries separated by |.',
      jsonSchemaExamples: ['group123:2:100|user456:1:20'],
    }),
  ),
  msg_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum recent messages returned per conversation.',
      jsonSchemaExamples: [20],
    }),
  ),
  only_unread: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description: 'Return unread conversations and channels explicitly present in last_msg_seqs.',
    }),
  ),
  exclude_channel_types: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Legacy channel types to exclude unless explicitly present in last_msg_seqs.',
    }),
  ),
  page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Legacy one-based page number. Zero disables pagination.',
    }),
  ),
  page_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(500)).annotate({
      description:
        'Legacy page size. Values at or below zero default to 100 when page is positive.',
    }),
  ),
})

export type LegacyConversationSyncRequest = Schema.Schema.Type<
  typeof LegacyConversationSyncRequestSchema
>

export const ConversationListKeySchema = Schema.Struct({
  channel_id: Schema.String.annotate({ jsonSchemaExamples: ['group123'] }),
  channel_type: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
})

export type ConversationListKey = Schema.Schema.Type<typeof ConversationListKeySchema>

export const ConversationLastMessageSchema = Schema.Struct({
  message_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1001] }),
  ),
  message_idstr: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1001'] })),
  message_seq: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  from_uid: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user123'] })),
  client_msg_no: Schema.optionalKey(Schema.String),
  server_timestamp_ms: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  payload: Schema.optionalKey(Schema.String),
})

export type ConversationLastMessage = Schema.Schema.Type<typeof ConversationLastMessageSchema>

export const ConversationListItemSchema = (() => {
  const M0 = ConversationListKeySchema
  const M1 = Schema.Struct({
    active_at: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    read_seq: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    deleted_to_seq: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    unread: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
    last_message: Schema.optionalKey(Schema.NullOr(ConversationLastMessageSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ConversationListItem = Schema.Schema.Type<typeof ConversationListItemSchema>

export const ConversationListResponseSchema = Schema.Struct({
  conversations: Schema.Array(ConversationListItemSchema),
  deletes: Schema.Array(ConversationListKeySchema),
  next_cursor: Schema.optionalKey(Schema.String),
  done: Schema.Boolean,
  coverage: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  tombstones_retained_since: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  reset_required: Schema.Boolean,
})

export type ConversationListResponse = Schema.Schema.Type<typeof ConversationListResponseSchema>

export const LegacyConversationSyncItemSchema = Schema.Struct({
  channel_id: Schema.String,
  channel_type: Schema.Number.check(Schema.isInt()),
  unread: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  timestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Last returned message timestamp in Unix seconds.' }),
  last_msg_seq: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  last_client_msg_no: Schema.String,
  offset_msg_seq: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  readed_to_msg_seq: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n })),
  version: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Last returned message timestamp expressed as Unix nanoseconds.' }),
  recents: Schema.Array(MessageResponseSchema),
})

export type LegacyConversationSyncItem = Schema.Schema.Type<typeof LegacyConversationSyncItemSchema>

export const ConnectionInfoSchema = Schema.Struct({
  cid: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [12345] }),
  ),
  uid: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user123'] })),
  device_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['device_456'] })),
  device_flag: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  uptime: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1h30m'] })),
  idle: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5m'] })),
  in_msgs: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [100] }),
  ),
  out_msgs: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [95] }),
  ),
  in_bytes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [10240] }),
  ),
  out_bytes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [9728] }),
  ),
})

export type ConnectionInfo = Schema.Schema.Type<typeof ConnectionInfoSchema>

export const ConnzResponseSchema = Schema.Struct({
  now: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2023-01-01T12:00:00Z'] }),
  ),
  num_connections: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1000] }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1000] }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [20] }),
  ),
  connections: Schema.optionalKey(Schema.Array(ConnectionInfoSchema)),
})

export type ConnzResponse = Schema.Schema.Type<typeof ConnzResponseSchema>

export const VarzResponseSchema = Schema.Struct({
  server_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
  server_name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['WuKongIM'] })),
  version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2.0.0'] })),
  connections: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1000] }),
  ),
  uptime: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['24h30m'] })),
  cpu: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ jsonSchemaExamples: [15.5] }),
  ),
  mem: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [536870912] }),
  ),
  in_msgs: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [10000] }),
  ),
  out_msgs: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [9500] }),
  ),
  in_bytes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1048576] }),
  ),
  out_bytes: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [972800] }),
  ),
})

export type VarzResponse = Schema.Schema.Type<typeof VarzResponseSchema>

export const LoginRequestSchema = Schema.Struct({
  username: Schema.String.annotate({ jsonSchemaExamples: ['admin'] }),
  password: Schema.String.annotate({ jsonSchemaExamples: ['password123'] }),
})

export type LoginRequest = Schema.Schema.Type<typeof LoginRequestSchema>

export const LoginResponseSchema = Schema.Struct({
  token: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'] }),
  ),
  expire: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1640995200] }),
  ),
})

export type LoginResponse = Schema.Schema.Type<typeof LoginResponseSchema>

export const BlacklistRequestSchema = Schema.Struct({
  channel_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description: 'Channel ID. Cannot be empty or contain special characters.',
    jsonSchemaExamples: ['group123'],
  }),
  channel_type: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(255),
  ).annotate({
    description: 'Channel type. Cannot be 0. (1=person, 2=group, etc.)',
    jsonSchemaExamples: [2],
  }),
  uids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of user IDs to add/remove from blacklist. Required for add/remove operations, optional for set operation.',
      jsonSchemaExamples: [['user1', 'user2', 'user3']],
    }),
  ),
}).annotate({
  description:
    'Request to manage channel blacklist. For blacklist_set operation, uids can be empty to clear the entire blacklist.',
  jsonSchemaExamples: [
    { channel_id: 'group123', channel_type: 2, uids: ['user1', 'user2'] },
    { channel_id: 'group123', channel_type: 2, uids: ['user1', 'user2', 'user3'] },
    { channel_id: 'group123', channel_type: 2, uids: [] },
  ],
})

export type BlacklistRequest = Schema.Schema.Type<typeof BlacklistRequestSchema>

export const WhitelistRequestSchema = Schema.Struct({
  channel_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description: 'Channel ID. Cannot be empty or contain special characters.',
    jsonSchemaExamples: ['group123'],
  }),
  channel_type: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(255),
  ).annotate({
    description: 'Channel type. Cannot be 0. (1=person, 2=group, etc.)',
    jsonSchemaExamples: [2],
  }),
  uids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of user IDs to add/remove from whitelist. Required for add/remove operations, optional for set operation.',
      jsonSchemaExamples: [['user1', 'user2', 'user3']],
    }),
  ),
}).annotate({
  description:
    'Request to manage channel whitelist. For whitelist_set operation, uids can be empty to clear the entire whitelist.',
  jsonSchemaExamples: [
    { channel_id: 'group123', channel_type: 2, uids: ['user1', 'user2'] },
    { channel_id: 'group123', channel_type: 2, uids: ['user1', 'user2', 'user3'] },
    { channel_id: 'group123', channel_type: 2, uids: [] },
  ],
})

export type WhitelistRequest = Schema.Schema.Type<typeof WhitelistRequestSchema>

export const MigrateResultResponseSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals(['running', 'completed', 'migrated']).annotate({
      jsonSchemaExamples: ['completed'],
    }),
  ),
  step: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['message'] })),
  last_err: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
  ),
  try_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
})

export type MigrateResultResponse = Schema.Schema.Type<typeof MigrateResultResponseSchema>

export const ChannelMessageSyncRequestSchema = Schema.Struct({
  login_uid: Schema.String.annotate({
    description: 'Current logged in user ID',
    jsonSchemaExamples: ['user123'],
  }),
  channel_id: Schema.String.annotate({
    description: 'Channel ID',
    jsonSchemaExamples: ['channel456'],
  }),
  channel_type: Schema.Literals([1, 2]).annotate({
    description: 'Channel type (1=person, 2=group)',
  }),
  start_message_seq: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Start message sequence (inclusive)',
      jsonSchemaExamples: [100],
    }),
  ),
  end_message_seq: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'End message sequence (exclusive)',
      jsonSchemaExamples: [200],
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(10000)).annotate({
      description: 'Maximum number of messages to return',
      jsonSchemaExamples: [50],
    }),
  ),
  pull_mode: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({ description: 'Pull mode (0=down, 1=up)' }),
  ),
  event_summary_mode: Schema.Literals(['basic', 'full'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('full')))
    .annotate({
      description:
        'Event summary mode for stream messages (`basic` or `full`). `full` includes snapshot payload.',
      jsonSchemaExamples: ['full'],
    }),
})

export type ChannelMessageSyncRequest = Schema.Schema.Type<typeof ChannelMessageSyncRequestSchema>

export const ChannelMessageSyncResponseSchema = Schema.Struct({
  start_message_seq: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Start message sequence',
      jsonSchemaExamples: [100],
    }),
  ),
  end_message_seq: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'End message sequence',
      jsonSchemaExamples: [200],
    }),
  ),
  more: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description: 'Whether there are more messages (1=yes, 0=no)',
    }),
  ),
  messages: Schema.optionalKey(Schema.Array(MessageResponseSchema)),
})

export type ChannelMessageSyncResponse = Schema.Schema.Type<typeof ChannelMessageSyncResponseSchema>

export const TagResponseSchema = Schema.Struct({
  tag: Schema.optionalKey(
    Schema.String.annotate({ description: 'Tag name', jsonSchemaExamples: ['important'] }),
  ),
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of items with this tag',
      jsonSchemaExamples: [42],
    }),
  ),
})

export type TagResponse = Schema.Schema.Type<typeof TagResponseSchema>

export const TagRemoveRequestSchema = Schema.Struct({
  tag: Schema.String.annotate({
    description: 'Tag name to remove',
    jsonSchemaExamples: ['obsolete'],
  }),
})

export type TagRemoveRequest = Schema.Schema.Type<typeof TagRemoveRequestSchema>

export const ManagerLoginRequestSchema = Schema.Struct({
  username: Schema.String.annotate({
    description: 'Manager username',
    jsonSchemaExamples: ['admin'],
  }),
  password: Schema.String.annotate({
    description: 'Manager password',
    jsonSchemaExamples: ['password123'],
  }),
})

export type ManagerLoginRequest = Schema.Schema.Type<typeof ManagerLoginRequestSchema>

export const ManagerLoginResponseSchema = Schema.Struct({
  token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Authentication token',
      jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'],
    }),
  ),
  expires_in: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Token expiration time in seconds',
      jsonSchemaExamples: [3600],
    }),
  ),
})

export type ManagerLoginResponse = Schema.Schema.Type<typeof ManagerLoginResponseSchema>

export const SystemSettingsResponseSchema = Schema.Struct({
  logger: Schema.optionalKey(
    Schema.Struct({
      trace_on: Schema.optionalKey(
        Schema.Literals([0, 1]).annotate({
          description: 'Whether tracing is enabled (1=yes, 0=no)',
        }),
      ),
      loki_on: Schema.optionalKey(
        Schema.Literals([0, 1]).annotate({
          description: 'Whether Loki logging is enabled (1=yes, 0=no)',
        }),
      ),
    }),
  ),
  prometheus_on: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description: 'Whether Prometheus metrics are enabled (1=yes, 0=no)',
    }),
  ),
  stress_on: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description: 'Whether stress testing is enabled (1=yes, 0=no)',
    }),
  ),
})

export type SystemSettingsResponse = Schema.Schema.Type<typeof SystemSettingsResponseSchema>

export const MessageSyncRequestSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'User ID', jsonSchemaExamples: ['user123'] }),
  message_seq: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
      .annotate({
        description: "Client's maximum message sequence number for incremental sync",
        jsonSchemaExamples: [12345],
      }),
  ),
  limit: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(200)))
    .annotate({ description: 'Maximum number of messages to sync', jsonSchemaExamples: [200] }),
})

export type MessageSyncRequest = Schema.Schema.Type<typeof MessageSyncRequestSchema>

export const MessageSyncAckRequestSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'User ID', jsonSchemaExamples: ['user123'] }),
  last_message_seq: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Last message sequence number acknowledged',
    jsonSchemaExamples: [12345],
  }),
})

export type MessageSyncAckRequest = Schema.Schema.Type<typeof MessageSyncAckRequestSchema>

export const SetUnreadRequestSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'User ID', jsonSchemaExamples: ['user123'] }),
  channel_id: Schema.String.annotate({
    description: 'Channel ID',
    jsonSchemaExamples: ['channel456'],
  }),
  channel_type: Schema.Literals([1, 2]).annotate({
    description: 'Channel type (1=person, 2=group)',
  }),
  unread: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Maximum unread count; the stored read_seq never moves backward',
    jsonSchemaExamples: [5],
  }),
})

export type SetUnreadRequest = Schema.Schema.Type<typeof SetUnreadRequestSchema>

export const DeleteConversationRequestSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'User ID', jsonSchemaExamples: ['user123'] }),
  channel_id: Schema.String.annotate({
    description: 'Channel ID',
    jsonSchemaExamples: ['channel456'],
  }),
  channel_type: Schema.Literals([1, 2]).annotate({
    description: 'Channel type (1=person, 2=group)',
  }),
})

export type DeleteConversationRequest = Schema.Schema.Type<typeof DeleteConversationRequestSchema>

export const ChannelResponseSchema = Schema.Struct({
  channel_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Channel ID', jsonSchemaExamples: ['channel456'] }),
  ),
  channel_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Channel type',
      jsonSchemaExamples: [2],
    }),
  ),
  large: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({ description: 'Whether channel is large (1=yes, 0=no)' }),
  ),
  ban: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({ description: 'Whether channel is banned (1=yes, 0=no)' }),
  ),
  disband: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({ description: 'Whether channel is disbanded (1=yes, 0=no)' }),
  ),
})

export type ChannelResponse = Schema.Schema.Type<typeof ChannelResponseSchema>

export const TmpChannelSubscriberSetRequestSchema = Schema.Struct({
  channel_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 64, {
      expected: 'a string of at most 64 characters',
    }),
  ).annotate({
    description: 'Temporary channel ID. Cannot contain special characters.',
    jsonSchemaExamples: ['tmp_channel_123'],
  }),
  uids: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({
      description: 'List of user IDs to set as subscribers for the temporary channel',
      jsonSchemaExamples: [['user1', 'user2', 'user3']],
    }),
}).annotate({
  description:
    'Request to set subscribers for a temporary channel. Used for internal cluster communication.',
})

export type TmpChannelSubscriberSetRequest = Schema.Schema.Type<
  typeof TmpChannelSubscriberSetRequestSchema
>

export const UpdatePluginNoRequestSchema = Schema.Struct({
  uid: Schema.String.annotate({ description: 'User ID', jsonSchemaExamples: ['user123'] }),
  plugin_no: Schema.String.annotate({
    description: 'Plugin number',
    jsonSchemaExamples: ['plugin_001'],
  }),
})

export type UpdatePluginNoRequest = Schema.Schema.Type<typeof UpdatePluginNoRequestSchema>

export const EventAppendRequestSchema = Schema.Struct({
  channel_id: Schema.String.annotate({
    description: "Channel ID. For person-to-person channels, this is the peer's UID.",
    jsonSchemaExamples: ['user_002'],
  }),
  channel_type: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Channel type. 1 = person-to-person, 2 = group.',
    jsonSchemaExamples: [1],
  }),
  from_uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Sender UID. Auto-filled from cache if the anchor message was sent with `is_stream: 1` on the same node. Defaults to system UID if both cache miss and omitted.',
      jsonSchemaExamples: ['user_001'],
    }),
  ),
  message_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Message ID of the anchor message, used for online push correlation. Auto-filled from cache if the anchor message was sent with `is_stream: 1` on the same node.',
        jsonSchemaExamples: [123456789],
      }),
  ),
  client_msg_no: Schema.String.annotate({
    description: 'Client message number of the anchor message. The message must already exist.',
    jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
  }),
  event_id: Schema.String.annotate({
    description:
      'Unique event identifier. Used for idempotency on persisted events (terminal events like stream.close / stream.error / stream.cancel).',
    jsonSchemaExamples: ['evt_abc123'],
  }),
  event_type: Schema.String.annotate({
    description:
      'Event type. Case-insensitive. `stream.delta` uses in-memory fast path; other event types are persisted.',
    jsonSchemaExamples: ['stream.delta'],
  }),
  event_key: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('main'))).annotate({
    description:
      'Event key for partitioning multiple event lanes within the same message. Defaults to `main`.',
    jsonSchemaExamples: ['main'],
  }),
  visibility: Schema.optionalKey(
    Schema.Literals(['public', 'private', 'restricted']).annotate({
      description: 'Event visibility.',
      jsonSchemaExamples: ['public'],
    }),
  ),
  occurred_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Event timestamp in milliseconds since epoch. Auto-filled with current time if omitted.',
        jsonSchemaExamples: [1709827200000],
      }),
  ),
  payload: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Event payload. Structure depends on event_type. For text deltas: `{"kind":"text","delta":"..."}`. For close: `{"end_reason":0}`. For error: `{"error":"..."}`. For non-text deltas: any JSON object.',
      jsonSchemaExamples: [{ kind: 'text', delta: 'Hello' }],
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Optional key-value headers attached to the event.',
    }),
  ),
}).annotate({ description: "Append an event to a message's event stream." })

export type EventAppendRequest = Schema.Schema.Type<typeof EventAppendRequestSchema>

export const EventAppendResponseSchema = Schema.Struct({
  client_msg_no: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Client message number.',
      jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
    }),
  ),
  event_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Normalized event key (e.g. empty -> `main`).',
      jsonSchemaExamples: ['main'],
    }),
  ),
  event_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Event ID echoed back.',
      jsonSchemaExamples: ['evt_abc123'],
    }),
  ),
  msg_event_seq: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
      .annotate({
        description:
          'Message-level event sequence number. For delta events (cache path), this is the last persisted seq. For persisted events, this is the newly allocated seq.',
        jsonSchemaExamples: [5],
      }),
  ),
  stream_status: Schema.optionalKey(
    Schema.Literals(['open', 'closed', 'error', 'cancelled']).annotate({
      description: 'Current event-key status after applying this event.',
      jsonSchemaExamples: ['open'],
    }),
  ),
  channel_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Channel ID (original, not fakeChannelID).',
      jsonSchemaExamples: ['user_002'],
    }),
  ),
  channel_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Channel type.',
      jsonSchemaExamples: [1],
    }),
  ),
  from_uid: Schema.optionalKey(
    Schema.String.annotate({ description: 'Sender UID.', jsonSchemaExamples: ['user_001'] }),
  ),
})

export type EventAppendResponse = Schema.Schema.Type<typeof EventAppendResponseSchema>

export const EventSyncRequestSchema = Schema.Struct({
  channel_id: Schema.String.annotate({
    description: 'Channel ID.',
    jsonSchemaExamples: ['user_002'],
  }),
  channel_type: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Channel type. 1 = person, 2 = group.',
    jsonSchemaExamples: [1],
  }),
  from_uid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Sender UID. Required for person-to-person channels to compute the internal channel ID.',
      jsonSchemaExamples: ['user_001'],
    }),
  ),
  client_msg_no: Schema.String.annotate({
    description: 'Client message number to sync events for.',
    jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
  }),
  event_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional event_key filter. If set, only projected state for this event key is returned.',
      jsonSchemaExamples: ['main'],
    }),
  ),
  from_msg_event_seq: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
    .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
    .annotate({
      description:
        'Cursor: only return events with `msg_event_seq > from_msg_event_seq`. Use 0 to fetch from the beginning.',
      jsonSchemaExamples: [0],
    }),
  limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(2000))
    .pipe(Schema.withDecodingDefault(Effect.succeed(200)))
    .annotate({
      description: 'Maximum number of events to return. Default 200, max 2000.',
      jsonSchemaExamples: [50],
    }),
  include_private: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'Set to 1 to include events with `private` or `restricted` visibility. Default 0 (exclude).',
      jsonSchemaExamples: [0],
    }),
}).annotate({ description: 'Sync events for a specific message.' })

export type EventSyncRequest = Schema.Schema.Type<typeof EventSyncRequestSchema>

export const EventSyncItemSchema = Schema.Struct({
  msg_event_seq: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
      .annotate({ description: 'Event sequence number.', jsonSchemaExamples: [3] }),
  ),
  event_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last event ID applied to this event key.',
      jsonSchemaExamples: ['evt_close_1'],
    }),
  ),
  event_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Event key identifier.', jsonSchemaExamples: ['main'] }),
  ),
  event_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Last event type applied to this event key.',
      jsonSchemaExamples: ['stream.close'],
    }),
  ),
  visibility: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Visibility of the last event.',
      jsonSchemaExamples: ['public'],
    }),
  ),
  occurred_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Timestamp of the last event in milliseconds.',
        jsonSchemaExamples: [1709827200000],
      }),
  ),
  payload: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Projected payload/snapshot. For text streams, typically `{"kind":"text","text":"..."}`.',
    }),
  ),
}).annotate({
  description:
    'Projected event state built from stored message-event state, not the raw append log.',
})

export type EventSyncItem = Schema.Schema.Type<typeof EventSyncItemSchema>

export const EventSyncResponseSchema = Schema.Struct({
  client_msg_no: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Echoed client message number.',
      jsonSchemaExamples: ['550e8400-e29b-41d4-a716-446655440000'],
    }),
  ),
  from_msg_event_seq: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
      .annotate({
        description: 'The cursor that was passed in the request.',
        jsonSchemaExamples: [0],
      }),
  ),
  next_msg_event_seq: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
      .annotate({
        description:
          'Cursor for the next page. Pass this as `from_msg_event_seq` in the next request.',
        jsonSchemaExamples: [5],
      }),
  ),
  more: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '1 if there are more events beyond this page, 0 otherwise.',
      jsonSchemaExamples: [0],
    }),
  ),
  filtered_by_event_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The event_key filter applied, empty string if no filter.',
      jsonSchemaExamples: [''],
    }),
  ),
  events: Schema.optionalKey(
    Schema.Array(EventSyncItemSchema).annotate({
      description: 'List of projected event states, ordered by msg_event_seq ascending.',
    }),
  ),
})

export type EventSyncResponse = Schema.Schema.Type<typeof EventSyncResponseSchema>

export const ErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error message',
      jsonSchemaExamples: ['Invalid request'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Detailed error description',
      jsonSchemaExamples: ['The provided parameters are invalid'],
    }),
  ),
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const getHealthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const getMigrateResultHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ description: 'Migration status' })),
      message: Schema.optionalKey(Schema.String.annotate({ description: 'Migration message' })),
    }),
  ),
})

export const getDocsHandler = defineHandler({})

export const getDocsOpenapiJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getDocsHealthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      service: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['docs'] })),
      description: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['WuKongIM API Documentation Service'] }),
      ),
      endpoints: Schema.optionalKey(
        Schema.Struct({
          swagger_ui: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/docs'] })),
          openapi_spec: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/docs/openapi.json'] }),
          ),
          health_check: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/docs/health'] }),
          ),
        }),
      ),
    }),
  ),
})

export const getRouteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      intranet: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(IMAddressResponseSchema),
})

export const postRouteBatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      intranet: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['user1', 'user2', 'user3']] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BatchIMAddressResponseSchema)),
})

export const postUserTokenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateTokenRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postUserDeviceQuitHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeviceQuitRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postUserOnlinestatusHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['user1', 'user2', 'user3']] }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OnlineStatusResponseSchema)),
})

export const getUserSystemuidsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['system', 'admin', 'bot']] }),
  ),
})

export const postUserSystemuidsAddHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SystemUidsRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postUserSystemuidsRemoveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SystemUidsRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postUserSystemuidsAddToCacheHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SystemUidsRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postUserSystemuidsRemoveFromCacheHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SystemUidsRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postUserUpdatePluginNoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdatePluginNoRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postConnRemoveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectionRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postConnKickHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConnectionRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postChannelHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChannelCreateRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postChannelInfoHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChannelInfoRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postChannelDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChannelDeleteRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postChannelSubscriberAddHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SubscriberAddRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postChannelSubscriberRemoveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SubscriberRemoveRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postChannelSubscriberRemoveAllHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChannelRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postChannelMessagesyncHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChannelMessageSyncRequestSchema),
  response: Schema.toStandardSchemaV1(ChannelMessageSyncResponseSchema),
})

export const getChannelMaxMessageSeqHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      message_seq: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Maximum message sequence number',
          jsonSchemaExamples: [12345],
        }),
      ),
    }),
  ),
})

export const getChannelLastMessageHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(MessageResponseSchema),
})

export const postChannelBlacklistAddHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BlacklistRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postChannelBlacklistSetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BlacklistRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postChannelBlacklistRemoveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BlacklistRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postChannelBlacklistRemoveAllHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChannelRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postChannelWhitelistAddHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WhitelistRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postChannelWhitelistSetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WhitelistRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postChannelWhitelistRemoveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(WhitelistRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postChannelWhitelistRemoveAllHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ChannelRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const getChannelWhitelistHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const postTmpchannelSubscriberSetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TmpChannelSubscriberSetRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postMessageSendHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MessageSendRequestSchema),
  response: Schema.toStandardSchemaV1(MessageSendResponseSchema),
})

export const postMessageSendbatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(MessageSendRequestSchema)),
  response: Schema.toStandardSchemaV1(Schema.Array(MessageSendResponseSchema)),
})

export const postMessageSyncHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MessageSyncRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(MessageResponseSchema)),
})

export const postMessageSyncackHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MessageSyncAckRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postMessageHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MessageSearchRequestSchema),
  response: Schema.toStandardSchemaV1(MessageResponseSchema),
})

export const postMessageEventHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EventAppendRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [200] }),
      ),
      data: Schema.optionalKey(EventAppendResponseSchema),
    }),
  ),
})

export const postMessageEventsyncHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EventSyncRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [200] }),
      ),
      data: Schema.optionalKey(EventSyncResponseSchema),
    }),
  ),
})

export const postMessagesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MessagesSearchRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(MessageResponseSchema)),
})

export const postConversationsClearUnreadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ClearUnreadRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postConversationsSetUnreadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SetUnreadRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postConversationsDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteConversationRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postConversationsActivateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteConversationRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const postConversationListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ConversationListRequestSchema),
  response: Schema.toStandardSchemaV1(ConversationListResponseSchema),
})

export const postConversationSyncHandler = defineHandler({
  json: Schema.toStandardSchemaV1(LegacyConversationSyncRequestSchema),
  response: Schema.toStandardSchemaV1(Schema.Array(LegacyConversationSyncItemSchema)),
})

export const getConnzHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.Literals(['in_msgs', 'out_msgs', 'in_bytes', 'out_bytes']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('in_msgs')),
      ),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      uid: Schema.optionalKey(Schema.String),
      node_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConnzResponseSchema),
})

export const getVarzHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      show: Schema.optionalKey(Schema.Literal('conn')),
      conn_limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
      node_id: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(VarzResponseSchema),
})

export const getVarzSettingHandler = defineHandler({
  response: Schema.toStandardSchemaV1(SystemSettingsResponseSchema),
})

export const getTagHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ tag: Schema.String })),
  response: Schema.toStandardSchemaV1(TagResponseSchema),
})

export const postTagRemoveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(TagRemoveRequestSchema),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const getTagsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TagResponseSchema)),
})

export const postManagerLoginHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ManagerLoginRequestSchema),
  response: Schema.toStandardSchemaV1(ManagerLoginResponseSchema),
})
