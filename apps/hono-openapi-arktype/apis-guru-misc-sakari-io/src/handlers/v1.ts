import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CampaignRequestSchema,
  CampaignResponseSchema,
  CampaignsResponseSchema,
  ContactRequestSchema,
  ContactResponseSchema,
  ContactUploadResponseSchema,
  ContactsResponseSchema,
  ConversationResponseSchema,
  ConversationsResponseSchema,
  ErrorResponseSchema,
  MessageResponseSchema,
  MessagesResponseSchema,
  SendMessagesRequestSchema,
  SendMessagesResponseSchema,
  ShareFileResponseSchema,
  TemplateRequestSchema,
  TemplateResponseSchema,
  TemplatesResponseSchema,
  WebhookResponseSchema,
  WebhooksResponseSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/accounts/:accountId/campaigns',
    describeRoute({
      operationId: 'campaigns.fetchAll',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CampaignsResponseSchema) } },
          description: 'successful operation',
        },
        '4XX': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'invalid request',
        },
        '5XX': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'invalid request',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch campaigns',
      tags: ['campaigns'],
    }),
    validator('param', type({ accountId: 'string' })),
    validator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/campaigns',
    describeRoute({
      operationId: 'campaigns.create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CampaignResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Create campaign',
      tags: ['campaigns'],
    }),
    validator('param', type({ accountId: 'string' })),
    validator('json', CampaignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    describeRoute({
      operationId: 'campaigns.fetch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CampaignResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch campaign by ID',
      tags: ['campaigns'],
    }),
    validator('param', type({ accountId: 'string', campaignId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    describeRoute({
      operationId: 'campaigns.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CampaignResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Updates a campaign',
      tags: ['campaigns'],
    }),
    validator('param', type({ accountId: 'string', campaignId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    describeRoute({
      operationId: 'campaigns.remove',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'success?': 'boolean' })) } },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Deletes a campaign',
      tags: ['campaigns'],
    }),
    validator('param', type({ accountId: 'string', campaignId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/contacts',
    describeRoute({
      operationId: 'contacts.fetchAll',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactsResponseSchema) } },
          description: 'successful operation',
        },
        '4XX': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'invalid request',
        },
        '5XX': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'invalid request',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch contacts',
      tags: ['contacts'],
    }),
    validator('param', type({ accountId: 'string' })),
    validator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'firstName?': 'string',
        'lastName?': 'string',
        'mobile?': 'string',
        'email?': 'string',
        'tags?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/contacts',
    describeRoute({
      operationId: 'contacts.create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(type(ContactsResponseSchema).or(ContactUploadResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Create contact',
      tags: ['contacts'],
    }),
    validator('param', type({ accountId: 'string' })),
    validator('query', type({ 'mergeStrategy?': "'append' | 'core' | 'remove'" })),
    validator('json', ContactRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/contacts/:contactId',
    describeRoute({
      operationId: 'contacts.fetch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch contact by ID',
      tags: ['contacts'],
    }),
    validator('param', type({ accountId: 'string', contactId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/contacts/:contactId',
    describeRoute({
      operationId: 'contacts.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ContactResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Updates a contact',
      tags: ['contacts'],
    }),
    validator('param', type({ accountId: 'string', contactId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/contacts/:contactId',
    describeRoute({
      operationId: 'contacts.remove',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'success?': 'boolean' })) } },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Deletes a contact',
      tags: ['contacts'],
    }),
    validator('param', type({ accountId: 'string', contactId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/conversations',
    describeRoute({
      operationId: 'conversations.fetchAll',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConversationsResponseSchema) } },
          description: 'successful operation',
        },
        '4XX': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'invalid request',
        },
        '5XX': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'invalid request',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch conversations',
      tags: ['conversations'],
    }),
    validator('param', type({ accountId: 'string' })),
    validator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/conversations/:conversationId',
    describeRoute({
      operationId: 'conversations.fetch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConversationResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch conversation by ID',
      tags: ['conversations'],
    }),
    validator('param', type({ accountId: 'string', conversationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/conversations/:conversationId/close',
    describeRoute({
      operationId: 'conversations.close',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ConversationResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Closes a conversation',
      tags: ['conversations'],
    }),
    validator('param', type({ accountId: 'string', conversationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/messages',
    describeRoute({
      operationId: 'messages.fetchAll',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MessagesResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch messages',
      tags: ['messages'],
    }),
    validator('param', type({ accountId: 'string' })),
    validator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'contactId?': 'string',
        'conversationId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/messages',
    describeRoute({
      operationId: 'messages.send',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SendMessagesResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Send Messages',
      tags: ['messages'],
    }),
    validator('param', type({ accountId: 'string' })),
    validator('json', SendMessagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/messages/:messageId',
    describeRoute({
      description: 'Returns a single messag',
      operationId: 'messages.fetch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MessageResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch message by id',
      tags: ['messages'],
    }),
    validator('param', type({ accountId: 'string', messageId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/templates',
    describeRoute({
      operationId: 'templates.fetchAll',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TemplatesResponseSchema) } },
          description: 'successful operation',
        },
        '4XX': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'invalid request',
        },
        '5XX': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'invalid request',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch templates',
      tags: ['templates'],
    }),
    validator('param', type({ accountId: 'string' })),
    validator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/templates',
    describeRoute({
      operationId: 'templates.create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(TemplatesResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Create template',
      tags: ['templates'],
    }),
    validator('param', type({ accountId: 'string' })),
    validator('json', TemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/templates/:templateId',
    describeRoute({
      operationId: 'templates.fetch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TemplateResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch template by ID',
      tags: ['templates'],
    }),
    validator('param', type({ accountId: 'string', templateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/templates/:templateId',
    describeRoute({
      operationId: 'templates.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TemplateResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Updates a template',
      tags: ['templates'],
    }),
    validator('param', type({ accountId: 'string', templateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/templates/:templateId',
    describeRoute({
      operationId: 'templates.remove',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'success?': 'boolean' })) } },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Deletes a template',
      tags: ['templates'],
    }),
    validator('param', type({ accountId: 'string', templateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/webhooks',
    describeRoute({
      description:
        'When messages are acknowledge by carriers, a notification is sent to the specified URL',
      operationId: 'webhooks.fetchAll',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhooksResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch active webhooks',
      tags: ['webhooks'],
    }),
    validator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/webhooks',
    describeRoute({
      description:
        'When messages are acknowledge by carriers, a notification is sent to the specified URL',
      operationId: 'webhooks.subscribe',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhookResponseSchema) } },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Subscribe to message events',
      tags: ['webhooks'],
    }),
    validator('param', type({ accountId: 'string' })),
    validator(
      'json',
      type({
        'eventTypes?': type(
          "'contact-created' | 'contact-updated' | 'contact-removed' | 'message-received' | 'message-sent' | 'message-status' | 'conversation-started' | 'contact-opt-out' | 'contact-opt-in' | 'list-opt-out' | 'list-opt-in'",
        ).array(),
        'url?': 'string.url',
        callbackUrl: 'unknown',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/webhooks/:url',
    describeRoute({
      description: 'Delete subscription for receiving notifications',
      operationId: 'webhooks.unsubscribe',
      responses: { '204': { description: 'successful operation' } },
      security: [{ sakari_auth: [] }],
      summary: 'Unsubscribe to message events',
      tags: ['webhooks'],
    }),
    validator('param', type({ accountId: 'string', url: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tools/sharefile',
    describeRoute({
      operationId: 'tools.shareFile',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ShareFileResponseSchema) } },
          description: 'successful operation',
        },
        '4XX': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'invalid request',
        },
        '5XX': {
          content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
          description: 'invalid request',
        },
      },
      security: [{ sakari_auth: [] }],
      summary:
        'Share file - use to host a file and generate a short link to be used directly in a message or as a link to media for a MMS',
      tags: ['tools'],
    }),
    validator('form', type({ 'media?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
