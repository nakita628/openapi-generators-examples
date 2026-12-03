import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CampaignsResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '4XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'invalid request',
        },
        '5XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'invalid request',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch campaigns',
      tags: ['campaigns'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(100n),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CampaignResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Create campaign',
      tags: ['campaigns'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CampaignRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    describeRoute({
      operationId: 'campaigns.fetch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CampaignResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch campaign by ID',
      tags: ['campaigns'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, campaignId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    describeRoute({
      operationId: 'campaigns.update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CampaignResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Updates a campaign',
      tags: ['campaigns'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, campaignId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    describeRoute({
      operationId: 'campaigns.remove',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Deletes a campaign',
      tags: ['campaigns'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, campaignId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/contacts',
    describeRoute({
      operationId: 'contacts.fetchAll',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactsResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '4XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'invalid request',
        },
        '5XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'invalid request',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch contacts',
      tags: ['contacts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(100n),
            ),
          ),
          firstName: Schema.optionalKey(Schema.String),
          lastName: Schema.optionalKey(Schema.String),
          mobile: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.String),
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
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([ContactsResponseSchema, ContactUploadResponseSchema]),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Create contact',
      tags: ['contacts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mergeStrategy: Schema.optionalKey(Schema.Literals(['append', 'core', 'remove'])),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ContactRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/contacts/:contactId',
    describeRoute({
      operationId: 'contacts.fetch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch contact by ID',
      tags: ['contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, contactId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/contacts/:contactId',
    describeRoute({
      operationId: 'contacts.update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Updates a contact',
      tags: ['contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, contactId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/contacts/:contactId',
    describeRoute({
      operationId: 'contacts.remove',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Deletes a contact',
      tags: ['contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, contactId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/conversations',
    describeRoute({
      operationId: 'conversations.fetchAll',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConversationsResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '4XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'invalid request',
        },
        '5XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'invalid request',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch conversations',
      tags: ['conversations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(100n),
            ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConversationResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch conversation by ID',
      tags: ['conversations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, conversationId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/conversations/:conversationId/close',
    describeRoute({
      operationId: 'conversations.close',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConversationResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Closes a conversation',
      tags: ['conversations'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, conversationId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/messages',
    describeRoute({
      operationId: 'messages.fetchAll',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessagesResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch messages',
      tags: ['messages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(100n),
            ),
          ),
          contactId: Schema.optionalKey(Schema.String),
          conversationId: Schema.optionalKey(Schema.String),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SendMessagesResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Send Messages',
      tags: ['messages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(SendMessagesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/messages/:messageId',
    describeRoute({
      description: 'Returns a single messag',
      operationId: 'messages.fetch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch message by id',
      tags: ['messages'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, messageId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/templates',
    describeRoute({
      operationId: 'templates.fetchAll',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplatesResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '4XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'invalid request',
        },
        '5XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'invalid request',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch templates',
      tags: ['templates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(100n),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplatesResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Create template',
      tags: ['templates'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/templates/:templateId',
    describeRoute({
      operationId: 'templates.fetch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch template by ID',
      tags: ['templates'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/templates/:templateId',
    describeRoute({
      operationId: 'templates.update',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplateResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Updates a template',
      tags: ['templates'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/templates/:templateId',
    describeRoute({
      operationId: 'templates.remove',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Deletes a template',
      tags: ['templates'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ accountId: Schema.String, templateId: Schema.String }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhooksResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch active webhooks',
      tags: ['webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WebhookResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Subscribe to message events',
      tags: ['webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            eventTypes: Schema.optionalKey(
              Schema.Array(
                Schema.Literals([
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
            url: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                jsonSchemaExamples: ['https://myserver.com/send/callback/here'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['callbackUrl'].every((key) => key in input))),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String, url: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tools/sharefile',
    describeRoute({
      operationId: 'tools.shareFile',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ShareFileResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '4XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'invalid request',
        },
        '5XX': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'invalid request',
        },
      },
      security: [{ sakari_auth: [] }],
      summary:
        'Share file - use to host a file and generate a short link to be used directly in a message or as a link to media for a MMS',
      tags: ['tools'],
    }),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ media: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
