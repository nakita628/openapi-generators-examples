import { t, type UnwrapSchema } from 'elysia'
import { ConversationSchema, MessageSchema } from '../../components/schemas'

export const ConversationsModel = {
  get_conversationsQuery: t.Object({
    category: t.Optional(t.String({ default: 'inbox' })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 30, default: 10 })),
    num_messages: t.Optional(t.Integer({ minimum: 0, maximum: 30, default: 10 })),
    include_num_unread: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    device_pixel_ratio: t.Optional(t.Number({ default: 1 })),
  }),
  get_conversationsResponse200: t.Object({
    conversations: t.Optional(t.Array(ConversationSchema)),
    num_unread: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'If the include_num_unread parameter is set to 1, this will be set to the total number of conversations that have unread messages matching the query parameters of the request.  If the include_num_unread parameter is set to 0, this will be null.\n',
      }),
    ),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  archive_all_conversationsBody: t.Form({
    message_id: t.String({
      description:
        'The message_id of the most recent message from the conversations that the client has downloaded.',
    }),
  }),
  mark_all_conversations_readBody: t.Form({
    message_id: t.String({
      description:
        'The message_id of the most recent message from the conversations that the client has downloaded.',
    }),
  }),
  search_conversationsQuery: t.Object({
    search: t.String(),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 30, default: 10 })),
    device_pixel_ratio: t.Optional(t.Number({ default: 1 })),
  }),
  search_conversationsResponse200: t.Object({
    conversations: t.Optional(t.Array(ConversationSchema)),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  delete_conversationParams: t.Object({ conversation_id: t.String() }),
  delete_conversationQuery: t.Object({ message_id: t.String() }),
  archive_conversationParams: t.Object({ conversation_id: t.String() }),
  block_conversationParams: t.Object({ conversation_id: t.String() }),
  mark_conversation_readParams: t.Object({ conversation_id: t.String() }),
  mark_conversation_readBody: t.Form({
    message_id: t.String({
      description:
        'The ID of the newest message in the conversation that the current user has read.',
    }),
  }),
  get_conversation_messagesParams: t.Object({ conversation_id: t.String() }),
  get_conversation_messagesQuery: t.Object({
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 30, default: 10 })),
    device_pixel_ratio: t.Optional(t.Number({ default: 1 })),
    include_conversation: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  get_conversation_messagesResponse200: t.Object({
    conversation: t.Optional(ConversationSchema),
    messages: t.Optional(t.Array(MessageSchema)),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  reply_to_conversationParams: t.Object({ conversation_id: t.String() }),
  reply_to_conversationBody: t.Form({
    content: t.String({ description: 'The content of the reply.' }),
    device_pixel_ratio: t.Optional(
      t.Numeric({
        description: 'Client device pixel ratio used to determine thumbnail size (default 1.0).',
        default: 1,
      }),
    ),
    photo_ids: t.Optional(
      t.String({
        description:
          'A comma separated list of the IDs of the photos that should be attached to this message.',
      }),
    ),
  }),
  report_conversationParams: t.Object({ conversation_id: t.String() }),
  report_conversationBody: t.Form({
    reason: t.String({
      description: 'A user provided reason why the conversation is being reported.',
    }),
  }),
  unarchive_conversationParams: t.Object({ conversation_id: t.String() }),
  unblock_conversationParams: t.Object({ conversation_id: t.String() }),
} as const

export type ConversationsModel = {
  [k in keyof typeof ConversationsModel]: UnwrapSchema<(typeof ConversationsModel)[k]>
}
