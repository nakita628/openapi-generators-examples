import { Elysia } from 'elysia'
import {
  AgentSchema,
  ContactDetailSchema,
  ConversationMessagesSchema,
  ConversationMetaSchema,
  MessageDetailedSchema,
} from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({
    Agent: AgentSchema,
    ContactDetail: ContactDetailSchema,
    ConversationMessages: ConversationMessagesSchema,
    ConversationMeta: ConversationMetaSchema,
    MessageDetailed: MessageDetailedSchema,
  })
  .get('/accounts/:account_id/conversations/:conversation_id/messages', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getConversationMessagesParams,
    response: { 200: 'ConversationMessages' },
    detail: {
      tags: ['Conversation'],
      summary: 'Get messages from a conversation',
      description: 'Returns all messages from a specific conversation',
      operationId: 'getConversationMessages',
    },
  })
