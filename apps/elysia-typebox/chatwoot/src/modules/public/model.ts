import { t, type UnwrapSchema } from 'elysia'
import { PublicConversationSchema, PublicMessageSchema } from '../../components/schemas'

export const PublicModel = {
  getDetailsOfAInboxParams: t.Object({ inbox_identifier: t.String() }),
  createAContactParams: t.Object({ inbox_identifier: t.String() }),
  getDetailsOfAContactParams: t.Object({
    inbox_identifier: t.String(),
    contact_identifier: t.String(),
  }),
  updateAContactParams: t.Object({ inbox_identifier: t.String(), contact_identifier: t.String() }),
  listAllContactConversationsParams: t.Object({
    inbox_identifier: t.String(),
    contact_identifier: t.String(),
  }),
  listAllContactConversationsQuery: t.Object({ identifier_hash: t.Optional(t.String()) }),
  listAllContactConversationsResponse200: t.Array(PublicConversationSchema, {
    description: 'Array of conversations',
  }),
  createAConversationParams: t.Object({
    inbox_identifier: t.String(),
    contact_identifier: t.String(),
  }),
  createAConversationQuery: t.Object({ identifier_hash: t.Optional(t.String()) }),
  getSingleConversationParams: t.Object({
    inbox_identifier: t.String(),
    contact_identifier: t.String(),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSingleConversationQuery: t.Object({ identifier_hash: t.Optional(t.String()) }),
  resolveConversationParams: t.Object({
    inbox_identifier: t.String(),
    contact_identifier: t.String(),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  resolveConversationQuery: t.Object({ identifier_hash: t.Optional(t.String()) }),
  toggleTypingStatusParams: t.Object({
    inbox_identifier: t.String(),
    contact_identifier: t.String(),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  toggleTypingStatusQuery: t.Object({
    identifier_hash: t.Optional(t.String()),
    typing_status: t.String(),
  }),
  toggleTypingStatusBody: t.Object({
    typing_status: t.Optional(
      t.UnionEnum(['on', 'off'], {
        example: 'on',
        description: 'The typing status to set',
        default: undefined,
      }),
    ),
  }),
  updateLastSeenParams: t.Object({
    inbox_identifier: t.String(),
    contact_identifier: t.String(),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateLastSeenQuery: t.Object({ identifier_hash: t.Optional(t.String()) }),
  listAllConversationMessagesParams: t.Object({
    inbox_identifier: t.String(),
    contact_identifier: t.String(),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  listAllConversationMessagesQuery: t.Object({ identifier_hash: t.Optional(t.String()) }),
  listAllConversationMessagesResponse200: t.Array(PublicMessageSchema, {
    description: 'Array of messages',
  }),
  createAMessageParams: t.Object({
    inbox_identifier: t.String(),
    contact_identifier: t.String(),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  createAMessageQuery: t.Object({ identifier_hash: t.Optional(t.String()) }),
  updateAMessageParams: t.Object({
    inbox_identifier: t.String(),
    contact_identifier: t.String(),
    conversation_id: t.Integer({ maximum: 9007199254740991 }),
    message_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateAMessageQuery: t.Object({ identifier_hash: t.Optional(t.String()) }),
} as const

export type PublicModel = { [k in keyof typeof PublicModel]: UnwrapSchema<(typeof PublicModel)[k]> }
