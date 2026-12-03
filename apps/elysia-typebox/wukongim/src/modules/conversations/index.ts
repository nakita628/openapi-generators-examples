import { Elysia } from 'elysia'
import {
  ClearUnreadRequestSchema,
  DeleteConversationRequestSchema,
  SetUnreadRequestSchema,
  SuccessResponseSchema,
} from '../../components/schemas'
import { ConversationsModel } from './model'

export const conversations = new Elysia()
  .model({
    ClearUnreadRequest: ClearUnreadRequestSchema,
    DeleteConversationRequest: DeleteConversationRequestSchema,
    SetUnreadRequest: SetUnreadRequestSchema,
    SuccessResponse: SuccessResponseSchema,
  })
  .post('/conversations/clearUnread', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ClearUnreadRequest',
    response: { 200: 'SuccessResponse' },
    detail: {
      tags: ['Conversation'],
      summary: 'Clear Conversation Unread',
      description: 'Advance the membership badge baseline to the latest committed ordinary message',
      operationId: 'postConversationsClearUnread',
    },
  })
  .post('/conversations/setUnread', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetUnreadRequest',
    response: { 200: 'SuccessResponse' },
    detail: {
      tags: ['Conversation'],
      summary: 'Set Conversation Unread',
      description:
        'Monotonically advance the membership badge baseline so unread is capped at the requested count',
      operationId: 'postConversationsSetUnread',
    },
  })
  .post('/conversations/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteConversationRequest',
    response: { 200: 'SuccessResponse' },
    detail: {
      tags: ['Conversation'],
      summary: 'Delete Conversation',
      description: 'Hide currently visible history while preserving channel membership',
      operationId: 'postConversationsDelete',
    },
  })
  .post('/conversations/activate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DeleteConversationRequest',
    response: { 200: 'SuccessResponse' },
    detail: {
      tags: ['Conversation'],
      summary: 'Activate Conversation',
      description: 'Prioritize a valid membership in future directory pages',
      operationId: 'postConversationsActivate',
    },
  })
