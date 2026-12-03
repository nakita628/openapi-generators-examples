import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const IMAddressResponseSchema = type({
  'tcp_addr?': 'string',
  'ws_addr?': 'string',
  'wss_addr?': 'string',
})

export type IMAddressResponse = typeof IMAddressResponseSchema.infer

export const BatchIMAddressResponseSchema = type({
  'uids?': 'string[]',
  'tcp_addr?': 'string',
  'ws_addr?': 'string',
  'wss_addr?': 'string',
})

export type BatchIMAddressResponse = typeof BatchIMAddressResponseSchema.infer

export const UpdateTokenRequestSchema = type({
  uid: 'string',
  token: 'string',
  'device_flag?': 'number.integer',
  'device_level?': 'number.integer',
})

export type UpdateTokenRequest = typeof UpdateTokenRequestSchema.infer

export const DeviceQuitRequestSchema = type({ uid: 'string', 'device_flag?': 'number.integer' })

export type DeviceQuitRequest = typeof DeviceQuitRequestSchema.infer

export const OnlineStatusResponseSchema = type({
  'uid?': 'string',
  'online?': '0 | 1',
  'device_flag?': 'number.integer',
})

export type OnlineStatusResponse = typeof OnlineStatusResponseSchema.infer

export const SystemUidsRequestSchema = type({ uids: 'string[]' })

export type SystemUidsRequest = typeof SystemUidsRequestSchema.infer

export const SuccessResponseSchema = type({ 'status?': 'string' })

export type SuccessResponse = typeof SuccessResponseSchema.infer

export const ConnectionRequestSchema = type({
  uid: 'string',
  conn_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'node_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'op_node_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ConnectionRequest = typeof ConnectionRequestSchema.infer

export const ChannelCreateRequestSchema = type({
  channel_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Channel ID. Cannot be empty or contain special characters.'),
  channel_type: type('number.integer >= 1 & number.integer <= 255').describe(
    'Channel type. Cannot be 0. (1=person, 2=group, etc.)',
  ),
  'large?': type('0 | 1').describe(
    "Whether it's a large group (0=no, 1=yes). Large groups have different performance characteristics.",
  ),
  'ban?': type('0 | 1').describe(
    'Whether the channel is banned (0=no, 1=yes). Banned channels prevent all users from sending/receiving messages except system accounts.',
  ),
  'disband?': type('0 | 1').describe(
    'Whether the channel is disbanded (0=no, 1=yes). Disbanded channels are marked as deleted.',
  ),
  'send_ban?': type('0 | 1').describe(
    'Whether sending messages is banned (0=no, 1=yes). When enabled, all members cannot send messages but can receive them. For person channels, the user can receive but not send messages.',
  ),
  'allow_stranger?': type('0 | 1').describe(
    'Whether to allow strangers to send messages (0=no, 1=yes). Currently only supported for person channels. When enabled, strangers can send messages to the user.',
  ),
  'reset?': type('0 | 1').describe(
    'Whether to reset subscribers (0=no, 1=yes). When enabled, all existing subscribers will be removed before adding new ones.',
  ),
  'subscribers?': type('string[]').describe(
    'List of initial subscriber user IDs. Not supported for person channels (channel_type=1).',
  ),
}).describe(
  'Request to create or update a channel with its basic information and initial subscribers.',
)

export type ChannelCreateRequest = typeof ChannelCreateRequestSchema.infer

export const ChannelInfoRequestSchema = type({
  channel_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Channel ID. Cannot be empty.'),
  channel_type: type('number.integer >= 1 & number.integer <= 255').describe(
    'Channel type. Cannot be 0. (1=person, 2=group, etc.)',
  ),
  'large?': type('0 | 1').describe("Whether it's a large group (0=no, 1=yes)"),
  'ban?': type('0 | 1').describe('Whether the channel is banned (0=no, 1=yes)'),
  'disband?': type('0 | 1').describe('Whether the channel is disbanded (0=no, 1=yes)'),
  'send_ban?': type('0 | 1').describe('Whether sending messages is banned (0=no, 1=yes)'),
  'allow_stranger?': type('0 | 1').describe(
    'Whether to allow strangers to send messages (0=no, 1=yes). Only supported for person channels.',
  ),
}).describe('Request to update or add channel basic information without affecting subscribers.')

export type ChannelInfoRequest = typeof ChannelInfoRequestSchema.infer

export const ChannelRequestSchema = type({
  channel_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Channel ID. Cannot be empty.'),
  channel_type: type('number.integer >= 1 & number.integer <= 255').describe(
    'Channel type (1=person, 2=group, etc.)',
  ),
}).describe('Generic channel request containing only channel_id and channel_type.')

export type ChannelRequest = typeof ChannelRequestSchema.infer

export const ChannelDeleteRequestSchema = type({
  channel_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Channel ID to delete. Cannot be empty.'),
  channel_type: type('number.integer >= 2 & number.integer <= 255').describe(
    'Channel type. Cannot be 1 (person channel). (2=group, etc.)',
  ),
}).describe(
  'Request to delete a channel. This will disband the channel and clear all messages. Not supported for person channels.',
)

export type ChannelDeleteRequest = typeof ChannelDeleteRequestSchema.infer

export const SubscriberAddRequestSchema = type({
  channel_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Channel ID. Cannot be empty or contain special characters.'),
  channel_type: type('number.integer >= 0 & number.integer <= 255').describe(
    'Channel type. Defaults to 2 (group) if 0. Cannot be 1 (person channel).',
  ),
  'reset?': type('0 | 1').describe(
    'Whether to reset existing subscribers (0=no, 1=yes). When enabled, all existing subscribers will be removed before adding new ones.',
  ),
  'temp_subscriber?': type('0 | 1').describe(
    'Whether these are temporary subscribers (0=no, 1=yes). Temporary subscribers are no longer supported in new versions.',
  ),
  subscribers: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe('List of user IDs to add as subscribers. Cannot be empty.'),
}).describe(
  "Request to add subscribers to a channel. Not supported for person channels. Will create the channel if it doesn't exist.",
)

export type SubscriberAddRequest = typeof SubscriberAddRequestSchema.infer

export const SubscriberRemoveRequestSchema = type({
  channel_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Channel ID. Cannot be empty or contain special characters.'),
  channel_type: type('number.integer >= 2 & number.integer <= 255').describe(
    'Channel type. Cannot be 1 (person channel). (2=group, etc.)',
  ),
  'temp_subscriber?': type('0 | 1').describe(
    'Whether these are temporary subscribers (0=no, 1=yes). Temporary subscribers are no longer supported in new versions.',
  ),
  subscribers: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe('List of user IDs to remove from subscribers. Cannot be empty.'),
}).describe(
  'Request to remove subscribers from a channel. Not supported for person channels. Will also delete their conversations.',
)

export type SubscriberRemoveRequest = typeof SubscriberRemoveRequestSchema.infer

export const MessageHeaderSchema = type({
  'no_persist?': type('0 | 1').describe(
    'Whether message should not be persisted (0=persist, 1=no persist)',
  ),
  'red_dot?': type('0 | 1').describe('Whether to show red dot notification (0=no, 1=yes)'),
  'sync_once?': type('0 | 1').describe('Whether message should be synced only once (0=no, 1=yes)'),
})

export type MessageHeader = typeof MessageHeaderSchema.infer

export const MessageSendRequestSchema = type({
  'header?': MessageHeaderSchema,
  'client_msg_no?': 'string',
  'stream_no?': 'string',
  'from_uid?': 'string',
  'channel_id?': 'string',
  'channel_type?': 'number.integer',
  'expire?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Message expiration time in seconds',
  ),
  'subscribers?': type('string[]').describe('Specific subscribers to send message to'),
  payload: type('string').describe('Base64 encoded message content'),
  'tag_key?': 'string',
})

export type MessageSendRequest = typeof MessageSendRequestSchema.infer

export const MessageSendResponseSchema = type({
  'message_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'message_seq?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'client_msg_no?': 'string',
})

export type MessageSendResponse = typeof MessageSendResponseSchema.infer

export const MessageEventKeyMetaSchema = type({
  'event_key?': type('string').describe('Event key identifier inside the message.'),
  'status?': type("'open' | 'closed' | 'error' | 'cancelled'").describe(
    'Current status of this event key projection.',
  ),
  'last_msg_event_seq?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Last msg_event_seq applied to this event key.'),
  'snapshot?': type('unknown | null').describe(
    'Optional merged snapshot payload (present in full summary mode).',
  ),
  'end_reason?': type('number.integer').describe(
    'Terminal reason code for stream-like event types.',
  ),
  'error?': type('string').describe('Terminal error text for stream.error.'),
})

export type MessageEventKeyMeta = typeof MessageEventKeyMetaSchema.infer

export const MessageEventMetaSchema = type({
  'has_events?': type('boolean').describe('Whether this message has associated event states.'),
  'event_version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Version of event projection (currently equals last_msg_event_seq).'),
  'last_msg_event_seq?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Largest msg_event_seq among all event keys.'),
  'event_key_count?': type('number.integer').describe(
    'Count of event keys associated with this message.',
  ),
  'open_event_key_count?': type('number.integer').describe(
    'Count of event keys still in open state.',
  ),
  'event_keys?': type(MessageEventKeyMetaSchema).array(),
})

export type MessageEventMeta = typeof MessageEventMetaSchema.infer

export const MessageEventSyncHintSchema = type({
  'client_msg_no?': type('string').describe('Anchor message client message number.'),
  'from_msg_event_seq?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Suggested cursor for `/message/eventsync`.'),
})

export type MessageEventSyncHint = typeof MessageEventSyncHintSchema.infer

export const MessageResponseSchema = type({
  'header?': MessageHeaderSchema,
  'setting?': type('number.integer').describe('Message setting flags.'),
  'message_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'message_idstr?': type('string').describe('String representation of message_id.'),
  'message_seq?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  'client_msg_no?': 'string',
  'end?': type('number.integer').describe(
    'Legacy stream end flag (1 means stream reached terminal state).',
  ),
  'end_reason?': type('number.integer').describe('Legacy stream end reason code.'),
  'error?': type('string').describe('Legacy stream error message.'),
  'stream_data?': type('string').describe(
    'Legacy merged stream data from main event_key snapshot.',
  ),
  'event_meta?': MessageEventMetaSchema,
  'event_sync_hint?': MessageEventSyncHintSchema,
  'from_uid?': 'string',
  'channel_id?': 'string',
  'channel_type?': 'number.integer',
  'topic?': 'string',
  'expire?': 'number.integer >= 0 & number.integer <= 4294967295',
  'timestamp?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'payload?': 'string',
})

export type MessageResponse = typeof MessageResponseSchema.infer

export const MessagesSearchRequestSchema = type({
  message_ids: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
})

export type MessagesSearchRequest = typeof MessagesSearchRequestSchema.infer

export const MessageSearchRequestSchema = type({
  message_id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type MessageSearchRequest = typeof MessageSearchRequestSchema.infer

export const ClearUnreadRequestSchema = type({
  uid: 'string',
  channel_id: 'string',
  channel_type: 'number.integer',
})

export type ClearUnreadRequest = typeof ClearUnreadRequestSchema.infer

export const ConversationListRequestSchema = type({
  uid: type('string').describe('User ID'),
  'cursor?': type('string').describe('Opaque membership directory cursor'),
  'limit?': type('number.integer >= 1 & number.integer <= 200').describe(
    'Maximum membership candidates scanned',
  ),
  'completed_coverage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("Coverage timestamp from the client's last completed directory pass"),
})

export type ConversationListRequest = typeof ConversationListRequestSchema.infer

export const LegacyConversationSyncRequestSchema = type({
  uid: type('string').describe('User ID'),
  'version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Legacy sync version. A positive value resumes from the effective read position when no channel cursor is supplied.',
    ),
  'last_msg_seqs?': type('string').describe(
    'Legacy per-channel cursors encoded as channel_id:channel_type:last_message_seq entries separated by |.',
  ),
  'msg_count?': type('number.integer').describe(
    'Maximum recent messages returned per conversation.',
  ),
  'only_unread?': type('0 | 1').describe(
    'Return unread conversations and channels explicitly present in last_msg_seqs.',
  ),
  'exclude_channel_types?': type('number.integer[]').describe(
    'Legacy channel types to exclude unless explicitly present in last_msg_seqs.',
  ),
  'page?': type('number.integer').describe(
    'Legacy one-based page number. Zero disables pagination.',
  ),
  'page_size?': type('number.integer <= 500').describe(
    'Legacy page size. Values at or below zero default to 100 when page is positive.',
  ),
})

export type LegacyConversationSyncRequest = typeof LegacyConversationSyncRequestSchema.infer

export const ConversationListKeySchema = type({
  channel_id: 'string',
  channel_type: 'number.integer',
})

export type ConversationListKey = typeof ConversationListKeySchema.infer

export const ConversationLastMessageSchema = type({
  'message_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'message_idstr?': 'string',
  'message_seq?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'from_uid?': 'string',
  'client_msg_no?': 'string',
  'server_timestamp_ms?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'payload?': 'string',
})

export type ConversationLastMessage = typeof ConversationLastMessageSchema.infer

export const ConversationListItemSchema = type(ConversationListKeySchema).and(
  type({
    'active_at?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'read_seq?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'deleted_to_seq?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'unread?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'last_message?': type(ConversationLastMessageSchema).or('null'),
  }),
)

export type ConversationListItem = typeof ConversationListItemSchema.infer

export const ConversationListResponseSchema = type({
  conversations: type(ConversationListItemSchema).array(),
  deletes: type(ConversationListKeySchema).array(),
  'next_cursor?': 'string',
  done: 'boolean',
  coverage: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  tombstones_retained_since: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  reset_required: 'boolean',
})

export type ConversationListResponse = typeof ConversationListResponseSchema.infer

export const LegacyConversationSyncItemSchema = type({
  channel_id: 'string',
  channel_type: 'number.integer',
  unread: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Last returned message timestamp in Unix seconds.'),
  last_msg_seq: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  last_client_msg_no: 'string',
  offset_msg_seq: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  readed_to_msg_seq: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64')),
  version: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Last returned message timestamp expressed as Unix nanoseconds.'),
  recents: type(MessageResponseSchema).array(),
})

export type LegacyConversationSyncItem = typeof LegacyConversationSyncItemSchema.infer

export const ConnectionInfoSchema = type({
  'cid?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'uid?': 'string',
  'device_id?': 'string',
  'device_flag?': 'number.integer',
  'uptime?': 'string',
  'idle?': 'string',
  'in_msgs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'out_msgs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'in_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'out_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type ConnectionInfo = typeof ConnectionInfoSchema.infer

export const ConnzResponseSchema = type({
  'now?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'num_connections?': 'number.integer',
  'total?': 'number.integer',
  'offset?': 'number.integer',
  'limit?': 'number.integer',
  'connections?': type(ConnectionInfoSchema).array(),
})

export type ConnzResponse = typeof ConnzResponseSchema.infer

export const VarzResponseSchema = type({
  'server_id?': 'string',
  'server_name?': 'string',
  'version?': 'string',
  'connections?': 'number.integer',
  'uptime?': 'string',
  'cpu?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'mem?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'in_msgs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'out_msgs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'in_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'out_bytes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type VarzResponse = typeof VarzResponseSchema.infer

export const LoginRequestSchema = type({ username: 'string', password: 'string' })

export type LoginRequest = typeof LoginRequestSchema.infer

export const LoginResponseSchema = type({
  'token?': 'string',
  'expire?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type LoginResponse = typeof LoginResponseSchema.infer

export const BlacklistRequestSchema = type({
  channel_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Channel ID. Cannot be empty or contain special characters.'),
  channel_type: type('number.integer >= 1 & number.integer <= 255').describe(
    'Channel type. Cannot be 0. (1=person, 2=group, etc.)',
  ),
  'uids?': type('string[]').describe(
    'List of user IDs to add/remove from blacklist. Required for add/remove operations, optional for set operation.',
  ),
}).describe(
  'Request to manage channel blacklist. For blacklist_set operation, uids can be empty to clear the entire blacklist.',
)

export type BlacklistRequest = typeof BlacklistRequestSchema.infer

export const WhitelistRequestSchema = type({
  channel_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Channel ID. Cannot be empty or contain special characters.'),
  channel_type: type('number.integer >= 1 & number.integer <= 255').describe(
    'Channel type. Cannot be 0. (1=person, 2=group, etc.)',
  ),
  'uids?': type('string[]').describe(
    'List of user IDs to add/remove from whitelist. Required for add/remove operations, optional for set operation.',
  ),
}).describe(
  'Request to manage channel whitelist. For whitelist_set operation, uids can be empty to clear the entire whitelist.',
)

export type WhitelistRequest = typeof WhitelistRequestSchema.infer

export const MigrateResultResponseSchema = type({
  'status?': "'running' | 'completed' | 'migrated'",
  'step?': 'string',
  'last_err?': 'string | null',
  'try_count?': 'number.integer',
})

export type MigrateResultResponse = typeof MigrateResultResponseSchema.infer

export const ChannelMessageSyncRequestSchema = type({
  login_uid: type('string').describe('Current logged in user ID'),
  channel_id: type('string').describe('Channel ID'),
  channel_type: type('1 | 2').describe('Channel type (1=person, 2=group)'),
  'start_message_seq?': type('number.integer').describe('Start message sequence (inclusive)'),
  'end_message_seq?': type('number.integer').describe('End message sequence (exclusive)'),
  'limit?': type('number.integer <= 10000').describe('Maximum number of messages to return'),
  'pull_mode?': type('0 | 1').describe('Pull mode (0=down, 1=up)'),
  'event_summary_mode?': type("'basic' | 'full'").describe(
    'Event summary mode for stream messages (`basic` or `full`). `full` includes snapshot payload.',
  ),
})

export type ChannelMessageSyncRequest = typeof ChannelMessageSyncRequestSchema.infer

export const ChannelMessageSyncResponseSchema = type({
  'start_message_seq?': type('number.integer').describe('Start message sequence'),
  'end_message_seq?': type('number.integer').describe('End message sequence'),
  'more?': type('0 | 1').describe('Whether there are more messages (1=yes, 0=no)'),
  'messages?': type(MessageResponseSchema).array(),
})

export type ChannelMessageSyncResponse = typeof ChannelMessageSyncResponseSchema.infer

export const TagResponseSchema = type({
  'tag?': type('string').describe('Tag name'),
  'count?': type('number.integer').describe('Number of items with this tag'),
})

export type TagResponse = typeof TagResponseSchema.infer

export const TagRemoveRequestSchema = type({ tag: type('string').describe('Tag name to remove') })

export type TagRemoveRequest = typeof TagRemoveRequestSchema.infer

export const ManagerLoginRequestSchema = type({
  username: type('string').describe('Manager username'),
  password: type('string').describe('Manager password'),
})

export type ManagerLoginRequest = typeof ManagerLoginRequestSchema.infer

export const ManagerLoginResponseSchema = type({
  'token?': type('string').describe('Authentication token'),
  'expires_in?': type('number.integer').describe('Token expiration time in seconds'),
})

export type ManagerLoginResponse = typeof ManagerLoginResponseSchema.infer

export const SystemSettingsResponseSchema = type({
  'logger?': type({
    'trace_on?': type('0 | 1').describe('Whether tracing is enabled (1=yes, 0=no)'),
    'loki_on?': type('0 | 1').describe('Whether Loki logging is enabled (1=yes, 0=no)'),
  }),
  'prometheus_on?': type('0 | 1').describe('Whether Prometheus metrics are enabled (1=yes, 0=no)'),
  'stress_on?': type('0 | 1').describe('Whether stress testing is enabled (1=yes, 0=no)'),
})

export type SystemSettingsResponse = typeof SystemSettingsResponseSchema.infer

export const MessageSyncRequestSchema = type({
  uid: type('string').describe('User ID'),
  'message_seq?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe("Client's maximum message sequence number for incremental sync"),
  'limit?': type('number.integer').describe('Maximum number of messages to sync'),
})

export type MessageSyncRequest = typeof MessageSyncRequestSchema.infer

export const MessageSyncAckRequestSchema = type({
  uid: type('string').describe('User ID'),
  last_message_seq: type('number.integer').describe('Last message sequence number acknowledged'),
})

export type MessageSyncAckRequest = typeof MessageSyncAckRequestSchema.infer

export const SetUnreadRequestSchema = type({
  uid: type('string').describe('User ID'),
  channel_id: type('string').describe('Channel ID'),
  channel_type: type('1 | 2').describe('Channel type (1=person, 2=group)'),
  unread: type('number.integer').describe(
    'Maximum unread count; the stored read_seq never moves backward',
  ),
})

export type SetUnreadRequest = typeof SetUnreadRequestSchema.infer

export const DeleteConversationRequestSchema = type({
  uid: type('string').describe('User ID'),
  channel_id: type('string').describe('Channel ID'),
  channel_type: type('1 | 2').describe('Channel type (1=person, 2=group)'),
})

export type DeleteConversationRequest = typeof DeleteConversationRequestSchema.infer

export const ChannelResponseSchema = type({
  'channel_id?': type('string').describe('Channel ID'),
  'channel_type?': type('number.integer').describe('Channel type'),
  'large?': type('0 | 1').describe('Whether channel is large (1=yes, 0=no)'),
  'ban?': type('0 | 1').describe('Whether channel is banned (1=yes, 0=no)'),
  'disband?': type('0 | 1').describe('Whether channel is disbanded (1=yes, 0=no)'),
})

export type ChannelResponse = typeof ChannelResponseSchema.infer

export const TmpChannelSubscriberSetRequestSchema = type({
  channel_id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Temporary channel ID. Cannot contain special characters.'),
  uids: type('string[]')
    .and(type('unknown[] >= 1'))
    .describe('List of user IDs to set as subscribers for the temporary channel'),
}).describe(
  'Request to set subscribers for a temporary channel. Used for internal cluster communication.',
)

export type TmpChannelSubscriberSetRequest = typeof TmpChannelSubscriberSetRequestSchema.infer

export const UpdatePluginNoRequestSchema = type({
  uid: type('string').describe('User ID'),
  plugin_no: type('string').describe('Plugin number'),
})

export type UpdatePluginNoRequest = typeof UpdatePluginNoRequestSchema.infer

export const EventAppendRequestSchema = type({
  channel_id: type('string').describe(
    "Channel ID. For person-to-person channels, this is the peer's UID.",
  ),
  channel_type: type('number.integer').describe('Channel type. 1 = person-to-person, 2 = group.'),
  'from_uid?': type('string').describe(
    'Sender UID. Auto-filled from cache if the anchor message was sent with `is_stream: 1` on the same node. Defaults to system UID if both cache miss and omitted.',
  ),
  'message_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Message ID of the anchor message, used for online push correlation. Auto-filled from cache if the anchor message was sent with `is_stream: 1` on the same node.',
    ),
  client_msg_no: type('string').describe(
    'Client message number of the anchor message. The message must already exist.',
  ),
  event_id: type('string').describe(
    'Unique event identifier. Used for idempotency on persisted events (terminal events like stream.close / stream.error / stream.cancel).',
  ),
  event_type: type('string').describe(
    'Event type. Case-insensitive. `stream.delta` uses in-memory fast path; other event types are persisted.',
  ),
  'event_key?': type('string').describe(
    'Event key for partitioning multiple event lanes within the same message. Defaults to `main`.',
  ),
  'visibility?': type("'public' | 'private' | 'restricted'").describe('Event visibility.'),
  'occurred_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Event timestamp in milliseconds since epoch. Auto-filled with current time if omitted.',
    ),
  'payload?': type({}).describe(
    'Event payload. Structure depends on event_type. For text deltas: `{"kind":"text","delta":"..."}`. For close: `{"end_reason":0}`. For error: `{"error":"..."}`. For non-text deltas: any JSON object.',
  ),
  'headers?': type({ '[string]': 'string' }).describe(
    'Optional key-value headers attached to the event.',
  ),
}).describe("Append an event to a message's event stream.")

export type EventAppendRequest = typeof EventAppendRequestSchema.infer

export const EventAppendResponseSchema = type({
  'client_msg_no?': type('string').describe('Client message number.'),
  'event_key?': type('string').describe('Normalized event key (e.g. empty -> `main`).'),
  'event_id?': type('string').describe('Event ID echoed back.'),
  'msg_event_seq?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe(
      'Message-level event sequence number. For delta events (cache path), this is the last persisted seq. For persisted events, this is the newly allocated seq.',
    ),
  'stream_status?': type("'open' | 'closed' | 'error' | 'cancelled'").describe(
    'Current event-key status after applying this event.',
  ),
  'channel_id?': type('string').describe('Channel ID (original, not fakeChannelID).'),
  'channel_type?': type('number.integer').describe('Channel type.'),
  'from_uid?': type('string').describe('Sender UID.'),
})

export type EventAppendResponse = typeof EventAppendResponseSchema.infer

export const EventSyncRequestSchema = type({
  channel_id: type('string').describe('Channel ID.'),
  channel_type: type('number.integer').describe('Channel type. 1 = person, 2 = group.'),
  'from_uid?': type('string').describe(
    'Sender UID. Required for person-to-person channels to compute the internal channel ID.',
  ),
  client_msg_no: type('string').describe('Client message number to sync events for.'),
  'event_key?': type('string').describe(
    'Optional event_key filter. If set, only projected state for this event key is returned.',
  ),
  'from_msg_event_seq?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe(
      'Cursor: only return events with `msg_event_seq > from_msg_event_seq`. Use 0 to fetch from the beginning.',
    ),
  'limit?': type('number.integer <= 2000').describe(
    'Maximum number of events to return. Default 200, max 2000.',
  ),
  'include_private?': type('number.integer').describe(
    'Set to 1 to include events with `private` or `restricted` visibility. Default 0 (exclude).',
  ),
}).describe('Sync events for a specific message.')

export type EventSyncRequest = typeof EventSyncRequestSchema.infer

export const EventSyncItemSchema = type({
  'msg_event_seq?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Event sequence number.'),
  'event_id?': type('string').describe('Last event ID applied to this event key.'),
  'event_key?': type('string').describe('Event key identifier.'),
  'event_type?': type('string').describe('Last event type applied to this event key.'),
  'visibility?': type('string').describe('Visibility of the last event.'),
  'occurred_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Timestamp of the last event in milliseconds.'),
  'payload?': type({}).describe(
    'Projected payload/snapshot. For text streams, typically `{"kind":"text","text":"..."}`.',
  ),
}).describe('Projected event state built from stored message-event state, not the raw append log.')

export type EventSyncItem = typeof EventSyncItemSchema.infer

export const EventSyncResponseSchema = type({
  'client_msg_no?': type('string').describe('Echoed client message number.'),
  'from_msg_event_seq?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('The cursor that was passed in the request.'),
  'next_msg_event_seq?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe('Cursor for the next page. Pass this as `from_msg_event_seq` in the next request.'),
  'more?': type('number.integer').describe(
    '1 if there are more events beyond this page, 0 otherwise.',
  ),
  'filtered_by_event_key?': type('string').describe(
    'The event_key filter applied, empty string if no filter.',
  ),
  'events?': type(EventSyncItemSchema)
    .array()
    .describe('List of projected event states, ordered by msg_event_seq ascending.'),
})

export type EventSyncResponse = typeof EventSyncResponseSchema.infer

export const ErrorResponseSchema = type({
  'error?': type('string').describe('Error message'),
  'message?': type('string').describe('Detailed error description'),
})

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const getHealthHandler = defineHandler({
  response: { '~standard': type({ 'status?': 'string' })['~standard'] },
})

export const getMigrateResultHandler = defineHandler({
  response: {
    '~standard': type({
      'status?': type('string').describe('Migration status'),
      'message?': type('string').describe('Migration message'),
    })['~standard'],
  },
})

export const getDocsHandler = defineHandler({})

export const getDocsOpenapiJsonHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getDocsHealthHandler = defineHandler({
  response: {
    '~standard': type({
      'status?': 'string',
      'service?': 'string',
      'description?': 'string',
      'endpoints?': type({
        'swagger_ui?': 'string',
        'openapi_spec?': 'string',
        'health_check?': 'string',
      }),
    })['~standard'],
  },
})

export const getRouteHandler = defineHandler({
  query: {
    '~standard': type({
      'intranet?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    })['~standard'],
  },
  response: { '~standard': IMAddressResponseSchema['~standard'] },
})

export const postRouteBatchHandler = defineHandler({
  query: {
    '~standard': type({
      'intranet?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    })['~standard'],
  },
  json: { '~standard': type('string[]')['~standard'] },
  response: { '~standard': type(BatchIMAddressResponseSchema).array()['~standard'] },
})

export const postUserTokenHandler = defineHandler({
  json: { '~standard': UpdateTokenRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postUserDeviceQuitHandler = defineHandler({
  json: { '~standard': DeviceQuitRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postUserOnlinestatusHandler = defineHandler({
  json: { '~standard': type('string[]')['~standard'] },
  response: { '~standard': type(OnlineStatusResponseSchema).array()['~standard'] },
})

export const getUserSystemuidsHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const postUserSystemuidsAddHandler = defineHandler({
  json: { '~standard': SystemUidsRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postUserSystemuidsRemoveHandler = defineHandler({
  json: { '~standard': SystemUidsRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postUserSystemuidsAddToCacheHandler = defineHandler({
  json: { '~standard': SystemUidsRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postUserSystemuidsRemoveFromCacheHandler = defineHandler({
  json: { '~standard': SystemUidsRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postUserUpdatePluginNoHandler = defineHandler({
  json: { '~standard': UpdatePluginNoRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postConnRemoveHandler = defineHandler({
  json: { '~standard': ConnectionRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postConnKickHandler = defineHandler({
  json: { '~standard': ConnectionRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postChannelHandler = defineHandler({
  json: { '~standard': ChannelCreateRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postChannelInfoHandler = defineHandler({
  json: { '~standard': ChannelInfoRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postChannelDeleteHandler = defineHandler({
  json: { '~standard': ChannelDeleteRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postChannelSubscriberAddHandler = defineHandler({
  json: { '~standard': SubscriberAddRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postChannelSubscriberRemoveHandler = defineHandler({
  json: { '~standard': SubscriberRemoveRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postChannelSubscriberRemoveAllHandler = defineHandler({
  json: { '~standard': ChannelRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postChannelMessagesyncHandler = defineHandler({
  json: { '~standard': ChannelMessageSyncRequestSchema['~standard'] },
  response: { '~standard': ChannelMessageSyncResponseSchema['~standard'] },
})

export const getChannelMaxMessageSeqHandler = defineHandler({
  query: {
    '~standard': type({
      channel_id: 'string',
      channel_type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'message_seq?': type('number.integer').describe('Maximum message sequence number'),
    })['~standard'],
  },
})

export const getChannelLastMessageHandler = defineHandler({
  query: {
    '~standard': type({
      channel_id: 'string',
      channel_type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2'),
      'login_uid?': 'string',
    })['~standard'],
  },
  response: { '~standard': MessageResponseSchema['~standard'] },
})

export const postChannelBlacklistAddHandler = defineHandler({
  json: { '~standard': BlacklistRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postChannelBlacklistSetHandler = defineHandler({
  json: { '~standard': BlacklistRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postChannelBlacklistRemoveHandler = defineHandler({
  json: { '~standard': BlacklistRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postChannelBlacklistRemoveAllHandler = defineHandler({
  json: { '~standard': ChannelRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postChannelWhitelistAddHandler = defineHandler({
  json: { '~standard': WhitelistRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postChannelWhitelistSetHandler = defineHandler({
  json: { '~standard': WhitelistRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postChannelWhitelistRemoveHandler = defineHandler({
  json: { '~standard': WhitelistRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postChannelWhitelistRemoveAllHandler = defineHandler({
  json: { '~standard': ChannelRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const getChannelWhitelistHandler = defineHandler({
  query: {
    '~standard': type({
      channel_id: 'string',
      channel_type: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('string[]')['~standard'] },
})

export const postTmpchannelSubscriberSetHandler = defineHandler({
  json: { '~standard': TmpChannelSubscriberSetRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postMessageSendHandler = defineHandler({
  json: { '~standard': MessageSendRequestSchema['~standard'] },
  response: { '~standard': MessageSendResponseSchema['~standard'] },
})

export const postMessageSendbatchHandler = defineHandler({
  json: { '~standard': type(MessageSendRequestSchema).array()['~standard'] },
  response: { '~standard': type(MessageSendResponseSchema).array()['~standard'] },
})

export const postMessageSyncHandler = defineHandler({
  json: { '~standard': MessageSyncRequestSchema['~standard'] },
  response: { '~standard': type(MessageResponseSchema).array()['~standard'] },
})

export const postMessageSyncackHandler = defineHandler({
  json: { '~standard': MessageSyncAckRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postMessageHandler = defineHandler({
  json: { '~standard': MessageSearchRequestSchema['~standard'] },
  response: { '~standard': MessageResponseSchema['~standard'] },
})

export const postMessageEventHandler = defineHandler({
  json: { '~standard': EventAppendRequestSchema['~standard'] },
  response: {
    '~standard': type({ 'status?': 'number.integer', 'data?': EventAppendResponseSchema })[
      '~standard'
    ],
  },
})

export const postMessageEventsyncHandler = defineHandler({
  json: { '~standard': EventSyncRequestSchema['~standard'] },
  response: {
    '~standard': type({ 'status?': 'number.integer', 'data?': EventSyncResponseSchema })[
      '~standard'
    ],
  },
})

export const postMessagesHandler = defineHandler({
  json: { '~standard': MessagesSearchRequestSchema['~standard'] },
  response: { '~standard': type(MessageResponseSchema).array()['~standard'] },
})

export const postConversationsClearUnreadHandler = defineHandler({
  json: { '~standard': ClearUnreadRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postConversationsSetUnreadHandler = defineHandler({
  json: { '~standard': SetUnreadRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postConversationsDeleteHandler = defineHandler({
  json: { '~standard': DeleteConversationRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postConversationsActivateHandler = defineHandler({
  json: { '~standard': DeleteConversationRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postConversationListHandler = defineHandler({
  json: { '~standard': ConversationListRequestSchema['~standard'] },
  response: { '~standard': ConversationListResponseSchema['~standard'] },
})

export const postConversationSyncHandler = defineHandler({
  json: { '~standard': LegacyConversationSyncRequestSchema['~standard'] },
  response: { '~standard': type(LegacyConversationSyncItemSchema).array()['~standard'] },
})

export const getConnzHandler = defineHandler({
  query: {
    '~standard': type({
      'sort?': "'in_msgs' | 'out_msgs' | 'in_bytes' | 'out_bytes'",
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'uid?': 'string',
      'node_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': ConnzResponseSchema['~standard'] },
})

export const getVarzHandler = defineHandler({
  query: {
    '~standard': type({
      'show?': "'conn'",
      'conn_limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'node_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': VarzResponseSchema['~standard'] },
})

export const getVarzSettingHandler = defineHandler({
  response: { '~standard': SystemSettingsResponseSchema['~standard'] },
})

export const getTagHandler = defineHandler({
  query: { '~standard': type({ tag: 'string' })['~standard'] },
  response: { '~standard': TagResponseSchema['~standard'] },
})

export const postTagRemoveHandler = defineHandler({
  json: { '~standard': TagRemoveRequestSchema['~standard'] },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const getTagsHandler = defineHandler({
  response: { '~standard': type(TagResponseSchema).array()['~standard'] },
})

export const postManagerLoginHandler = defineHandler({
  json: { '~standard': ManagerLoginRequestSchema['~standard'] },
  response: { '~standard': ManagerLoginResponseSchema['~standard'] },
})
