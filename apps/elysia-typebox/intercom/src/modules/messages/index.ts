import { Elysia } from 'elysia'
import {
  AdminSchema,
  CreateMessageRequestSchema,
  ErrorSchema,
  MessageSchema,
  RecipientSchema,
  TeamPriorityLevelSchema,
  WhatsappMessageStatusSchema,
  WhatsappMessageStatusListSchema,
} from '../../components/schemas'
import { MessagesModel } from './model'

export const messages = new Elysia()
  .model({
    Admin: AdminSchema,
    CreateMessageRequest: CreateMessageRequestSchema,
    Error: ErrorSchema,
    Message: MessageSchema,
    Recipient: RecipientSchema,
    TeamPriorityLevel: TeamPriorityLevelSchema,
    WhatsappMessageStatus: WhatsappMessageStatusSchema,
    WhatsappMessageStatusList: WhatsappMessageStatusListSchema,
  })
  .post('/messages', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: MessagesModel.createMessageHeaders,
    body: 'CreateMessageRequest',
    response: {
      200: 'Message',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      422: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Messages'],
      summary: 'Create a message',
      description:
        'You can create a message that has been initiated by an admin. The conversation can be either an in-app message, an email or whatsapp.\n\n> 🚧 Sending for visitors\n>\n> There can be a short delay between when a contact is created and when a contact becomes available to be messaged through the API. A 404 Not Found error will be returned in this case.\n\nThis will return the Message model that has been created.\n\n> 🚧 Retrieving Associated Conversations\n>\n> For in-app and email messages, there will be no conversation present until the contact responds. Once they do, you will have to search for a contact\'s conversations with the id of the message.\n>\n> For `whatsapp` messages, the conversation is created when the message is sent, and its id is returned as `conversation_id`.\n\n{% admonition type="warning" name="Messages from contacts" %}\n`from` should be an admin. A request with a user or lead as `from` is not rejected: it creates a conversation initiated by that contact, as the Create a conversation endpoint (`POST /conversations`) does, and the `to`, `cc` and `bcc` fields are ignored. To create a conversation initiated by a contact, use `POST /conversations`.\n{% /admonition %}\n',
      operationId: 'createMessage',
    },
  })
  .get('/messages/whatsapp/status', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: MessagesModel.RetrieveWhatsAppMessageStatusQuery,
    headers: MessagesModel.RetrieveWhatsAppMessageStatusHeaders,
    response: {
      200: 'WhatsappMessageStatus',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
    },
    detail: {
      tags: ['Messages', 'WhatsApp'],
      summary: 'Retrieve WhatsApp message delivery status',
      description:
        'Retrieves the delivery status of a specific WhatsApp message by its message ID.\n\n\nReturns the current status, conversation details, and any error information if the message failed to deliver.\n',
      operationId: 'RetrieveWhatsAppMessageStatus',
    },
  })
  .get('/messages/status', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: MessagesModel.getWhatsAppMessageStatusQuery,
    headers: MessagesModel.getWhatsAppMessageStatusHeaders,
    response: {
      200: 'WhatsappMessageStatusList',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      500: 'Error',
    },
    detail: {
      tags: ['Messages', 'WhatsApp'],
      summary: 'Get statuses of all messages sent based on the specified ruleset_id',
      description:
        'Retrieves statuses of messages sent from the Outbound module. Currently, this API only supports WhatsApp messages.\n\n\nThis endpoint returns paginated status events for WhatsApp messages sent via the Outbound module, providing\ninformation about delivery state and related message details.\n',
      operationId: 'getWhatsAppMessageStatus',
    },
  })
