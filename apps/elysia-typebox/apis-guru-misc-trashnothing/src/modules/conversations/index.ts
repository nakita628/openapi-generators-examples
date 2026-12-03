import { Elysia, t } from 'elysia'
import {
  ConversationSchema,
  MessageSchema,
  PhotoSchema,
  PostSchema,
  UserSchema,
} from '../../components/schemas'
import { ConversationsModel } from './model'

export const conversations = new Elysia()
  .model({
    Conversation: ConversationSchema,
    Message: MessageSchema,
    Photo: PhotoSchema,
    Post: PostSchema,
    User: UserSchema,
  })
  .get('/conversations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConversationsModel.get_conversationsQuery,
    response: { 200: ConversationsModel.get_conversationsResponse200, 400: t.Void() },
    detail: { tags: ['messages'], summary: 'List conversations', operationId: 'get_conversations' },
  })
  .put('/conversations/archive-all', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConversationsModel.archive_all_conversationsBody,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['messages'],
      summary: 'Archive all conversations',
      operationId: 'archive_all_conversations',
    },
  })
  .put('/conversations/mark-all-read', ({ body }) => { throw new Error('Not implemented') }, {
    body: ConversationsModel.mark_all_conversations_readBody,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['messages'],
      summary: 'Mark all conversations as read',
      operationId: 'mark_all_conversations_read',
    },
  })
  .get('/conversations/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConversationsModel.search_conversationsQuery,
    response: { 200: ConversationsModel.search_conversationsResponse200, 400: t.Void() },
    detail: {
      tags: ['messages'],
      summary: 'Search conversations',
      description: 'Searches all conversations except blocked conversations.',
      operationId: 'search_conversations',
    },
  })
  .delete('/conversations/:conversation_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.delete_conversationParams,
    query: ConversationsModel.delete_conversationQuery,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['messages'],
      summary: 'Delete conversation',
      operationId: 'delete_conversation',
    },
  })
  .put('/conversations/:conversation_id/archive', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.archive_conversationParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['messages'],
      summary: 'Archive conversation',
      operationId: 'archive_conversation',
    },
  })
  .put('/conversations/:conversation_id/block', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.block_conversationParams,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['messages'],
      summary: 'Block conversation',
      operationId: 'block_conversation',
    },
  })
  .put('/conversations/:conversation_id/mark-read', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.mark_conversation_readParams,
    body: ConversationsModel.mark_conversation_readBody,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['messages'],
      summary: 'Mark conversation as read',
      operationId: 'mark_conversation_read',
    },
  })
  .get('/conversations/:conversation_id/messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.get_conversation_messagesParams,
    query: ConversationsModel.get_conversation_messagesQuery,
    response: {
      200: ConversationsModel.get_conversation_messagesResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
    },
    detail: {
      tags: ['messages'],
      summary: 'List conversation messages',
      operationId: 'get_conversation_messages',
    },
  })
  .post('/conversations/:conversation_id/reply', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.reply_to_conversationParams,
    body: ConversationsModel.reply_to_conversationBody,
    response: { 200: 'Message', 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['messages'],
      summary: 'Reply to conversation',
      operationId: 'reply_to_conversation',
    },
  })
  .post('/conversations/:conversation_id/report', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.report_conversationParams,
    body: ConversationsModel.report_conversationBody,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['messages'],
      summary: 'Report conversation',
      operationId: 'report_conversation',
    },
  })
  .put('/conversations/:conversation_id/unarchive', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.unarchive_conversationParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['messages'],
      summary: 'Unarchive conversation',
      operationId: 'unarchive_conversation',
    },
  })
  .put('/conversations/:conversation_id/unblock', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConversationsModel.unblock_conversationParams,
    response: { 200: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['messages'],
      summary: 'Unblock conversation',
      operationId: 'unblock_conversation',
    },
  })
