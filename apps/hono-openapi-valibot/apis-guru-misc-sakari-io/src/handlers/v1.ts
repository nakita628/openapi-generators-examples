import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ accountId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          name: v.string(),
        }),
      ),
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
    validator('param', v.object({ accountId: v.string() })),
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
    validator('param', v.object({ accountId: v.string(), campaignId: v.string() })),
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
    validator('param', v.object({ accountId: v.string(), campaignId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    describeRoute({
      operationId: 'campaigns.remove',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ success: v.boolean() }))) },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Deletes a campaign',
      tags: ['campaigns'],
    }),
    validator('param', v.object({ accountId: v.string(), campaignId: v.string() })),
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
    validator('param', v.object({ accountId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          firstName: v.string(),
          lastName: v.string(),
          mobile: v.string(),
          email: v.string(),
          tags: v.string(),
        }),
      ),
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
              schema: resolver(v.union([ContactsResponseSchema, ContactUploadResponseSchema])),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Create contact',
      tags: ['contacts'],
    }),
    validator('param', v.object({ accountId: v.string() })),
    validator(
      'query',
      v.partial(v.object({ mergeStrategy: v.picklist(['append', 'core', 'remove']) })),
    ),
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
    validator('param', v.object({ accountId: v.string(), contactId: v.string() })),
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
    validator('param', v.object({ accountId: v.string(), contactId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/contacts/:contactId',
    describeRoute({
      operationId: 'contacts.remove',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ success: v.boolean() }))) },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Deletes a contact',
      tags: ['contacts'],
    }),
    validator('param', v.object({ accountId: v.string(), contactId: v.string() })),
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
    validator('param', v.object({ accountId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
        }),
      ),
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
    validator('param', v.object({ accountId: v.string(), conversationId: v.string() })),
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
    validator('param', v.object({ accountId: v.string(), conversationId: v.string() })),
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
    validator('param', v.object({ accountId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          contactId: v.string(),
          conversationId: v.string(),
        }),
      ),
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
    validator('param', v.object({ accountId: v.string() })),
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
    validator('param', v.object({ accountId: v.string(), messageId: v.string() })),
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
    validator('param', v.object({ accountId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          name: v.string(),
        }),
      ),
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
    validator('param', v.object({ accountId: v.string() })),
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
    validator('param', v.object({ accountId: v.string(), templateId: v.string() })),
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
    validator('param', v.object({ accountId: v.string(), templateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/templates/:templateId',
    describeRoute({
      operationId: 'templates.remove',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ success: v.boolean() }))) },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Deletes a template',
      tags: ['templates'],
    }),
    validator('param', v.object({ accountId: v.string(), templateId: v.string() })),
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
    validator('param', v.object({ accountId: v.string() })),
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
    validator('param', v.object({ accountId: v.string() })),
    validator(
      'json',
      v.pipe(
        v.looseObject({
          eventTypes: v.optional(
            v.array(
              v.picklist([
                'contact-created',
                'contact-updated',
                'contact-removed',
                'message-received',
                'message-sent',
                'message-status',
                'conversation-started',
                'contact-opt-out',
                'contact-opt-in',
                'list-opt-out',
                'list-opt-in',
              ]),
            ),
          ),
          url: v.optional(
            v.pipe(
              v.pipe(v.string(), v.url()),
              v.metadata({ examples: ['https://myserver.com/send/callback/here'] }),
            ),
          ),
        }),
        v.check((input) => ['callbackUrl'].every((key) => key in input)),
      ),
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
    validator('param', v.object({ accountId: v.string(), url: v.string() })),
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
    validator('form', v.partial(v.object({ media: v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
