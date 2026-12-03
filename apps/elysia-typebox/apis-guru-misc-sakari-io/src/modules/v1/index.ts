import { Elysia, t } from 'elysia'
import {
  CampaignSchema,
  CampaignRequestSchema,
  CampaignResponseSchema,
  CampaignsResponseSchema,
  ContactSchema,
  ContactIdentifiersSchema,
  ContactRequestSchema,
  ContactResponseSchema,
  ContactUploadResponseSchema,
  ContactsResponseSchema,
  ConversationSchema,
  ConversationResponseSchema,
  ConversationsResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  MessageSchema,
  MessageResponseSchema,
  MessagesResponseSchema,
  PaginatedResponseSchema,
  PhoneNumberSchema,
  SendMessagesRequestSchema,
  SendMessagesResponseSchema,
  ShareFileResponseSchema,
  TagSchema,
  TemplateSchema,
  TemplateRequestSchema,
  TemplateResponseSchema,
  TemplatesResponseSchema,
  UpdatedSchema,
  WebhookSchema,
  WebhookResponseSchema,
  WebhooksResponseSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Campaign: CampaignSchema,
    CampaignRequest: CampaignRequestSchema,
    CampaignResponse: CampaignResponseSchema,
    CampaignsResponse: CampaignsResponseSchema,
    Contact: ContactSchema,
    ContactIdentifiers: ContactIdentifiersSchema,
    ContactRequest: ContactRequestSchema,
    ContactResponse: ContactResponseSchema,
    ContactUploadResponse: ContactUploadResponseSchema,
    ContactsResponse: ContactsResponseSchema,
    Conversation: ConversationSchema,
    ConversationResponse: ConversationResponseSchema,
    ConversationsResponse: ConversationsResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    Message: MessageSchema,
    MessageResponse: MessageResponseSchema,
    MessagesResponse: MessagesResponseSchema,
    PaginatedResponse: PaginatedResponseSchema,
    PhoneNumber: PhoneNumberSchema,
    SendMessagesRequest: SendMessagesRequestSchema,
    SendMessagesResponse: SendMessagesResponseSchema,
    ShareFileResponse: ShareFileResponseSchema,
    Tag: TagSchema,
    Template: TemplateSchema,
    TemplateRequest: TemplateRequestSchema,
    TemplateResponse: TemplateResponseSchema,
    TemplatesResponse: TemplatesResponseSchema,
    Updated: UpdatedSchema,
    Webhook: WebhookSchema,
    WebhookResponse: WebhookResponseSchema,
    WebhooksResponse: WebhooksResponseSchema,
  })
  .get('/v1/accounts/:accountId/campaigns', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.campaignsFetchAllParams,
    query: V1Model.campaignsFetchAllQuery,
    response: { 200: 'CampaignsResponse', '4XX': 'ErrorResponse', '5XX': 'ErrorResponse' },
    detail: {
      tags: ['campaigns'],
      summary: 'Fetch campaigns',
      operationId: 'campaigns.fetchAll',
      security: [{ sakari_auth: [] }],
    },
  })
  .post('/v1/accounts/:accountId/campaigns', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.campaignsCreateParams,
    body: 'CampaignRequest',
    response: { 201: 'CampaignResponse' },
    detail: {
      tags: ['campaigns'],
      summary: 'Create campaign',
      operationId: 'campaigns.create',
      security: [{ sakari_auth: [] }],
    },
  })
  .get('/v1/accounts/:accountId/campaigns/:campaignId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.campaignsFetchParams,
    response: { 200: 'CampaignResponse' },
    detail: {
      tags: ['campaigns'],
      summary: 'Fetch campaign by ID',
      operationId: 'campaigns.fetch',
      security: [{ sakari_auth: [] }],
    },
  })
  .put('/v1/accounts/:accountId/campaigns/:campaignId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.campaignsUpdateParams,
    response: { 200: 'CampaignResponse' },
    detail: {
      tags: ['campaigns'],
      summary: 'Updates a campaign',
      operationId: 'campaigns.update',
      security: [{ sakari_auth: [] }],
    },
  })
  .delete('/v1/accounts/:accountId/campaigns/:campaignId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.campaignsRemoveParams,
    response: { 200: V1Model.campaignsRemoveResponse200 },
    detail: {
      tags: ['campaigns'],
      summary: 'Deletes a campaign',
      operationId: 'campaigns.remove',
      security: [{ sakari_auth: [] }],
    },
  })
  .get('/v1/accounts/:accountId/contacts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactsFetchAllParams,
    query: V1Model.contactsFetchAllQuery,
    response: { 200: 'ContactsResponse', '4XX': 'ErrorResponse', '5XX': 'ErrorResponse' },
    detail: {
      tags: ['contacts'],
      summary: 'Fetch contacts',
      operationId: 'contacts.fetchAll',
      security: [{ sakari_auth: [] }],
    },
  })
  .post('/v1/accounts/:accountId/contacts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactsCreateParams,
    query: V1Model.contactsCreateQuery,
    body: 'ContactRequest',
    response: { 201: V1Model.contactsCreateResponse201 },
    detail: {
      tags: ['contacts'],
      summary: 'Create contact',
      operationId: 'contacts.create',
      security: [{ sakari_auth: [] }],
    },
  })
  .get('/v1/accounts/:accountId/contacts/:contactId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactsFetchParams,
    response: { 200: 'ContactResponse' },
    detail: {
      tags: ['contacts'],
      summary: 'Fetch contact by ID',
      operationId: 'contacts.fetch',
      security: [{ sakari_auth: [] }],
    },
  })
  .put('/v1/accounts/:accountId/contacts/:contactId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactsUpdateParams,
    response: { 200: 'ContactResponse' },
    detail: {
      tags: ['contacts'],
      summary: 'Updates a contact',
      operationId: 'contacts.update',
      security: [{ sakari_auth: [] }],
    },
  })
  .delete('/v1/accounts/:accountId/contacts/:contactId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.contactsRemoveParams,
    response: { 200: V1Model.contactsRemoveResponse200 },
    detail: {
      tags: ['contacts'],
      summary: 'Deletes a contact',
      operationId: 'contacts.remove',
      security: [{ sakari_auth: [] }],
    },
  })
  .get('/v1/accounts/:accountId/conversations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.conversationsFetchAllParams,
    query: V1Model.conversationsFetchAllQuery,
    response: { 200: 'ConversationsResponse', '4XX': 'ErrorResponse', '5XX': 'ErrorResponse' },
    detail: {
      tags: ['conversations'],
      summary: 'Fetch conversations',
      operationId: 'conversations.fetchAll',
      security: [{ sakari_auth: [] }],
    },
  })
  .get('/v1/accounts/:accountId/conversations/:conversationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.conversationsFetchParams,
    response: { 200: 'ConversationResponse' },
    detail: {
      tags: ['conversations'],
      summary: 'Fetch conversation by ID',
      operationId: 'conversations.fetch',
      security: [{ sakari_auth: [] }],
    },
  })
  .put('/v1/accounts/:accountId/conversations/:conversationId/close', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.conversationsCloseParams,
    response: { 200: 'ConversationResponse' },
    detail: {
      tags: ['conversations'],
      summary: 'Closes a conversation',
      operationId: 'conversations.close',
      security: [{ sakari_auth: [] }],
    },
  })
  .get('/v1/accounts/:accountId/messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.messagesFetchAllParams,
    query: V1Model.messagesFetchAllQuery,
    response: { 200: 'MessagesResponse' },
    detail: {
      tags: ['messages'],
      summary: 'Fetch messages',
      operationId: 'messages.fetchAll',
      security: [{ sakari_auth: [] }],
    },
  })
  .post('/v1/accounts/:accountId/messages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.messagesSendParams,
    body: 'SendMessagesRequest',
    response: { 200: 'SendMessagesResponse' },
    detail: {
      tags: ['messages'],
      summary: 'Send Messages',
      operationId: 'messages.send',
      security: [{ sakari_auth: [] }],
    },
  })
  .get('/v1/accounts/:accountId/messages/:messageId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.messagesFetchParams,
    response: { 200: 'MessageResponse' },
    detail: {
      tags: ['messages'],
      summary: 'Fetch message by id',
      description: 'Returns a single messag',
      operationId: 'messages.fetch',
      security: [{ sakari_auth: [] }],
    },
  })
  .get('/v1/accounts/:accountId/templates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.templatesFetchAllParams,
    query: V1Model.templatesFetchAllQuery,
    response: { 200: 'TemplatesResponse', '4XX': 'ErrorResponse', '5XX': 'ErrorResponse' },
    detail: {
      tags: ['templates'],
      summary: 'Fetch templates',
      operationId: 'templates.fetchAll',
      security: [{ sakari_auth: [] }],
    },
  })
  .post('/v1/accounts/:accountId/templates', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.templatesCreateParams,
    body: 'TemplateRequest',
    response: { 201: 'TemplatesResponse' },
    detail: {
      tags: ['templates'],
      summary: 'Create template',
      operationId: 'templates.create',
      security: [{ sakari_auth: [] }],
    },
  })
  .get('/v1/accounts/:accountId/templates/:templateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.templatesFetchParams,
    response: { 200: 'TemplateResponse' },
    detail: {
      tags: ['templates'],
      summary: 'Fetch template by ID',
      operationId: 'templates.fetch',
      security: [{ sakari_auth: [] }],
    },
  })
  .put('/v1/accounts/:accountId/templates/:templateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.templatesUpdateParams,
    response: { 200: 'TemplateResponse' },
    detail: {
      tags: ['templates'],
      summary: 'Updates a template',
      operationId: 'templates.update',
      security: [{ sakari_auth: [] }],
    },
  })
  .delete('/v1/accounts/:accountId/templates/:templateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.templatesRemoveParams,
    response: { 200: V1Model.templatesRemoveResponse200 },
    detail: {
      tags: ['templates'],
      summary: 'Deletes a template',
      operationId: 'templates.remove',
      security: [{ sakari_auth: [] }],
    },
  })
  .get('/v1/accounts/:accountId/webhooks', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.webhooksFetchAllParams,
    response: { 200: 'WebhooksResponse' },
    detail: {
      tags: ['webhooks'],
      summary: 'Fetch active webhooks',
      description:
        'When messages are acknowledge by carriers, a notification is sent to the specified URL',
      operationId: 'webhooks.fetchAll',
      security: [{ sakari_auth: [] }],
    },
  })
  .post('/v1/accounts/:accountId/webhooks', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.webhooksSubscribeParams,
    body: V1Model.webhooksSubscribeBody,
    response: { 200: 'WebhookResponse' },
    detail: {
      tags: ['webhooks'],
      summary: 'Subscribe to message events',
      description:
        'When messages are acknowledge by carriers, a notification is sent to the specified URL',
      operationId: 'webhooks.subscribe',
      security: [{ sakari_auth: [] }],
    },
  })
  .delete('/v1/accounts/:accountId/webhooks/:url', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.webhooksUnsubscribeParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['webhooks'],
      summary: 'Unsubscribe to message events',
      description: 'Delete subscription for receiving notifications',
      operationId: 'webhooks.unsubscribe',
      callbacks: {
        event: {
          '{$request.body#/callbackUrl}': {
            post: {
              requestBody: {
                content: { 'application/json': { schema: { $ref: '#/components/schemas/Event' } } },
                required: true,
              },
              responses: {
                '200': { description: 'Your server returns this code if it accepts the callback' },
              },
            },
          },
        },
      },
      security: [{ sakari_auth: [] }],
    },
  })
  .post('/v1/tools/sharefile', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.toolsShareFileBody,
    response: { 200: 'ShareFileResponse', '4XX': 'ErrorResponse', '5XX': 'ErrorResponse' },
    detail: {
      tags: ['tools'],
      summary:
        'Share file - use to host a file and generate a short link to be used directly in a message or as a link to media for a MMS',
      operationId: 'tools.shareFile',
      security: [{ sakari_auth: [] }],
    },
  })
