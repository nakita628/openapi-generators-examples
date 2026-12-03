import { t, type UnwrapSchema } from 'elysia'

export const ConversationsModel = {
  postConversationsSchedulesBody: t.Form({
    date: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    roll_up: t.Optional(t.BooleanString({ default: false })),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  postConversationsSearchesBody: t.Form({
    date: t.Optional(t.String()),
    gt_message_id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    query: t.String(),
  }),
  getConversationsStatusesQuery: t.Object({
    filter: t.Optional(
      t.UnionEnum(['new', 'introductions', 'unreplied', 'notifications'], { default: undefined }),
    ),
    include_archived: t.Optional(t.Boolean({ default: false })),
    bubbled: t.Optional(t.Boolean({ default: false })),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  getConversationsByIDParams: t.Object({
    ID: t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), { maxItems: 100 }),
  }),
  getConversationsByIDMessagesParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  getConversationsByIDMessagesQuery: t.Object({
    gt_message_id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    exclude_self: t.Optional(t.Boolean({ default: false })),
    date: t.Optional(t.String()),
    bubbled: t.Optional(t.Boolean({ default: false })),
    record_seen: t.Optional(t.Boolean({ default: false })),
    timeout: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  postConversationsByIDMessagesParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  postConversationsByIDMessagesBody: t.Form({
    bubbled: t.Optional(t.BooleanString({ default: false })),
    metadata_0_key: t.Optional(t.String()),
    metadata_0_privacy: t.Optional(
      t.UnionEnum(['Public', 'Private', 'Bubbled', 'User'], { default: undefined }),
    ),
    'metadata_0_values[]': t.Optional(t.ArrayQuery(t.String())),
    metadata_1_key: t.Optional(t.String()),
    metadata_1_privacy: t.Optional(
      t.UnionEnum(['Public', 'Private', 'Bubbled', 'User'], { default: undefined }),
    ),
    'metadata_1_values[]': t.Optional(t.ArrayQuery(t.String())),
    metadata_2_key: t.Optional(t.String()),
    metadata_2_privacy: t.Optional(
      t.UnionEnum(['Public', 'Private', 'Bubbled', 'User'], { default: undefined }),
    ),
    'metadata_2_values[]': t.Optional(t.ArrayQuery(t.String())),
    text_emoticons: t.Optional(t.BooleanString({ default: false })),
    text_raw: t.String(),
  }),
  postConversationsByIDSchedulesParams: t.Object({
    ID: t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), { maxItems: 100 }),
  }),
  postConversationsByIDSchedulesBody: t.Form({
    date: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    roll_up: t.Optional(t.BooleanString({ default: false })),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  postConversationsByIDSearchesParams: t.Object({
    ID: t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), { maxItems: 100 }),
  }),
  postConversationsByIDSearchesBody: t.Form({
    date: t.Optional(t.String()),
    gt_message_id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    query: t.String(),
  }),
  getConversationsByIDStatusesParams: t.Object({
    ID: t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), { maxItems: 100 }),
  }),
  patchConversationsByIDStatusesParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
  patchConversationsByIDStatusesBody: t.Form({ archived_status: t.BooleanString() }),
} as const

export type ConversationsModel = {
  [k in keyof typeof ConversationsModel]: UnwrapSchema<(typeof ConversationsModel)[k]>
}
