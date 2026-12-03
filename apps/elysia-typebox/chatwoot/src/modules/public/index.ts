import { Elysia, t } from 'elysia'
import {
  BadRequestErrorSchema,
  PublicContactSchema,
  PublicContactCreateUpdatePayloadSchema,
  PublicContactRecordSchema,
  PublicConversationSchema,
  PublicConversationCreatePayloadSchema,
  PublicInboxSchema,
  PublicMessageSchema,
  PublicMessageAttachmentSchema,
  PublicMessageCreatePayloadSchema,
  PublicMessageSenderSchema,
  PublicMessageUpdatePayloadSchema,
  RequestErrorSchema,
} from '../../components/schemas'
import { PublicModel } from './model'

export const publicModule = new Elysia()
  .model({
    BadRequestError: BadRequestErrorSchema,
    PublicContact: PublicContactSchema,
    PublicContactCreateUpdatePayload: PublicContactCreateUpdatePayloadSchema,
    PublicContactRecord: PublicContactRecordSchema,
    PublicConversation: PublicConversationSchema,
    PublicConversationCreatePayload: PublicConversationCreatePayloadSchema,
    PublicInbox: PublicInboxSchema,
    PublicMessage: PublicMessageSchema,
    PublicMessageAttachment: PublicMessageAttachmentSchema,
    PublicMessageCreatePayload: PublicMessageCreatePayloadSchema,
    PublicMessageSender: PublicMessageSenderSchema,
    PublicMessageUpdatePayload: PublicMessageUpdatePayloadSchema,
    RequestError: RequestErrorSchema,
  })
  .get('/public/api/v1/inboxes/:inbox_identifier', ({ params }) => { throw new Error('Not implemented') }, {
    params: PublicModel.getDetailsOfAInboxParams,
    response: { 200: 'PublicInbox', 401: 'BadRequestError', 404: 'BadRequestError' },
    detail: {
      tags: ['Inbox API'],
      summary: 'Inbox details',
      description: 'Get the details of an inbox',
      operationId: 'get-details-of-a-inbox',
    },
  })
  .post('/public/api/v1/inboxes/:inbox_identifier/contacts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PublicModel.createAContactParams,
    body: 'PublicContactCreateUpdatePayload',
    response: { 200: 'PublicContact', 401: 'BadRequestError' },
    detail: {
      tags: ['Contacts API'],
      summary: 'Create a contact',
      description: 'Create a contact',
      operationId: 'create-a-contact',
    },
  })
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.getDetailsOfAContactParams,
      response: { 200: 'PublicContact', 401: 'BadRequestError', 404: 'BadRequestError' },
      detail: {
        tags: ['Contacts API'],
        summary: 'Get a contact',
        description: 'Get the details of a contact',
        operationId: 'get-details-of-a-contact',
      },
    },
  )
  .patch(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.updateAContactParams,
      body: 'PublicContactCreateUpdatePayload',
      response: { 200: 'PublicContactRecord', 401: 'BadRequestError' },
      detail: {
        tags: ['Contacts API'],
        summary: 'Update a contact',
        description: "Update a contact's attributes",
        operationId: 'update-a-contact',
      },
    },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.listAllContactConversationsParams,
      query: PublicModel.listAllContactConversationsQuery,
      response: { 200: PublicModel.listAllContactConversationsResponse200, 401: 'BadRequestError' },
      detail: {
        tags: ['Conversations API'],
        summary: 'List all conversations',
        description: 'List all conversations for the contact',
        operationId: 'list-all-contact-conversations',
      },
    },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.createAConversationParams,
      query: PublicModel.createAConversationQuery,
      body: 'PublicConversationCreatePayload',
      response: { 200: 'PublicConversation', 401: 'BadRequestError' },
      detail: {
        tags: ['Conversations API'],
        summary: 'Create a conversation',
        description: 'Create a conversation',
        operationId: 'create-a-conversation',
      },
    },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.getSingleConversationParams,
      query: PublicModel.getSingleConversationQuery,
      response: { 200: 'PublicConversation', 401: 'BadRequestError', 404: 'BadRequestError' },
      detail: {
        tags: ['Conversations API'],
        summary: 'Get a single conversation',
        description: 'Retrieves the details of a specific conversation',
        operationId: 'get-single-conversation',
      },
    },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/toggle_status',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.resolveConversationParams,
      query: PublicModel.resolveConversationQuery,
      response: { 200: 'PublicConversation', 401: 'BadRequestError', 404: 'BadRequestError' },
      detail: {
        tags: ['Conversations API'],
        summary: 'Resolve a conversation',
        description: 'Marks a conversation as resolved',
        operationId: 'resolve-conversation',
      },
    },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/toggle_typing',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.toggleTypingStatusParams,
      query: PublicModel.toggleTypingStatusQuery,
      body: PublicModel.toggleTypingStatusBody,
      response: { 200: t.Void(), 401: 'BadRequestError', 404: 'BadRequestError' },
      detail: {
        tags: ['Conversations API'],
        summary: 'Toggle typing status',
        description: 'Toggles the typing status in a conversation',
        operationId: 'toggle-typing-status',
      },
    },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/update_last_seen',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.updateLastSeenParams,
      query: PublicModel.updateLastSeenQuery,
      response: { 200: t.Void(), 401: 'BadRequestError', 404: 'BadRequestError' },
      detail: {
        tags: ['Conversations API'],
        summary: 'Update last seen and mark messages read',
        description:
          "Updates the contact's last seen time for the conversation and marks agent messages\nsent before that time as read. Use this to send read receipts from a custom client\nbuilt on the API channel, so agents can see when the contact has read their messages.\n",
        operationId: 'update-last-seen',
      },
    },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.listAllConversationMessagesParams,
      query: PublicModel.listAllConversationMessagesQuery,
      response: { 200: PublicModel.listAllConversationMessagesResponse200, 401: 'BadRequestError' },
      detail: {
        tags: ['Messages API'],
        summary: 'List all messages',
        description: 'List all messages in the conversation',
        operationId: 'list-all-conversation-messages',
      },
    },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.createAMessageParams,
      query: PublicModel.createAMessageQuery,
      body: 'PublicMessageCreatePayload',
      response: { 200: 'PublicMessage', 401: 'BadRequestError' },
      detail: {
        tags: ['Messages API'],
        summary: 'Create a message',
        description: 'Create a message',
        operationId: 'create-a-message',
      },
    },
  )
  .patch(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages/:message_id',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: PublicModel.updateAMessageParams,
      query: PublicModel.updateAMessageQuery,
      body: 'PublicMessageUpdatePayload',
      response: { 200: 'PublicMessage', 401: 'BadRequestError' },
      detail: {
        tags: ['Messages API'],
        summary: 'Update a message',
        description: 'Update a message',
        operationId: 'update-a-message',
      },
    },
  )
