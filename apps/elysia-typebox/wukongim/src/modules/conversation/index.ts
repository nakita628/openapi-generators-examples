import { Elysia, t } from 'elysia'
import {
  ConversationLastMessageSchema,
  ConversationListItemSchema,
  ConversationListKeySchema,
  ConversationListRequestSchema,
  ConversationListResponseSchema,
  LegacyConversationSyncItemSchema,
  LegacyConversationSyncRequestSchema,
  MessageEventKeyMetaSchema,
  MessageEventMetaSchema,
  MessageEventSyncHintSchema,
  MessageHeaderSchema,
  MessageResponseSchema,
} from '../../components/schemas'
import { ConversationModel } from './model'

export const conversation = new Elysia()
  .model({
    ConversationLastMessage: ConversationLastMessageSchema,
    ConversationListItem: ConversationListItemSchema,
    ConversationListKey: ConversationListKeySchema,
    ConversationListRequest: ConversationListRequestSchema,
    ConversationListResponse: ConversationListResponseSchema,
    LegacyConversationSyncItem: LegacyConversationSyncItemSchema,
    LegacyConversationSyncRequest: LegacyConversationSyncRequestSchema,
    MessageEventKeyMeta: MessageEventKeyMetaSchema,
    MessageEventMeta: MessageEventMetaSchema,
    MessageEventSyncHint: MessageEventSyncHintSchema,
    MessageHeader: MessageHeaderSchema,
    MessageResponse: MessageResponseSchema,
  })
  .post('/conversation/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConversationListRequest',
    response: {
      200: 'ConversationListResponse',
      500: ConversationModel.postConversationListResponse500,
      503: t.Void(),
    },
    detail: {
      tags: ['Conversation'],
      summary: 'List Membership-Backed Conversations',
      description:
        'Reads Leader-persisted messages without runtime activation. Failed SENDs may appear. Any read error fails the page; retry the original cursor.',
      operationId: 'postConversationList',
    },
  })
  .post('/conversation/sync', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LegacyConversationSyncRequest',
    response: { 200: ConversationModel.postConversationSyncResponse200 },
    detail: {
      tags: ['Conversation'],
      summary: 'Sync Conversations (Legacy)',
      description:
        'Legacy heads and recents read current-Leader persisted storage without runtime activation. Failed SENDs may appear. Any read failure aborts the request; retry the original request. Legacy fields, filters and cursor rules remain unchanged. List and sync share 16 active requests and a five-second deadline. Sync allows up to 1,000 candidates, 200 Channels per batch, 10,000 requested recent messages and 32 MiB of base/stream payloads; exhausted budgets fail without partial data.',
      operationId: 'postConversationSync',
    },
  })
