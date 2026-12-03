import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const v1Handler = new Hono()
  .get(
    '/v1/accounts/:accountId/campaigns',
    describeRoute({
      operationId: 'campaigns.fetchAll',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CampaignsResponseSchema)) },
          },
          description: 'successful operation',
        },
        '4XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'invalid request',
        },
        '5XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'invalid request',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch campaigns',
      tags: ['campaigns'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(CampaignResponseSchema)) },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Create campaign',
      tags: ['campaigns'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountId: Type.String() }))),
    validator('json', toStandardSchemaV1(CampaignRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    describeRoute({
      operationId: 'campaigns.fetch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CampaignResponseSchema)) },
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
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), campaignId: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(CampaignResponseSchema)) },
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
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), campaignId: Type.String() })),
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
                toStandardSchemaV1(Type.Object({ success: Type.Optional(Type.Boolean()) })),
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
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), campaignId: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ContactsResponseSchema)) },
          },
          description: 'successful operation',
        },
        '4XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'invalid request',
        },
        '5XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'invalid request',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch contacts',
      tags: ['contacts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          firstName: Type.Optional(Type.String()),
          lastName: Type.Optional(Type.String()),
          mobile: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          tags: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Union([ContactsResponseSchema, ContactUploadResponseSchema]),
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
    validator('param', toStandardSchemaV1(Type.Object({ accountId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          mergeStrategy: Type.Optional(
            Type.Union([Type.Literal('append'), Type.Literal('core'), Type.Literal('remove')]),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ContactRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/contacts/:contactId',
    describeRoute({
      operationId: 'contacts.fetch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContactResponseSchema)) },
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
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), contactId: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ContactResponseSchema)) },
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
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), contactId: Type.String() })),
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
                toStandardSchemaV1(Type.Object({ success: Type.Optional(Type.Boolean()) })),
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
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), contactId: Type.String() })),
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
              schema: resolver(toStandardSchemaV1(ConversationsResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '4XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'invalid request',
        },
        '5XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'invalid request',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch conversations',
      tags: ['conversations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(ConversationResponseSchema)),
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
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), conversationId: Type.String() })),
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
              schema: resolver(toStandardSchemaV1(ConversationResponseSchema)),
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
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), conversationId: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(MessagesResponseSchema)) },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch messages',
      tags: ['messages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          contactId: Type.Optional(Type.String()),
          conversationId: Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(SendMessagesResponseSchema)),
            },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Send Messages',
      tags: ['messages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountId: Type.String() }))),
    validator('json', toStandardSchemaV1(SendMessagesRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(MessageResponseSchema)) },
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
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), messageId: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(TemplatesResponseSchema)) },
          },
          description: 'successful operation',
        },
        '4XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'invalid request',
        },
        '5XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'invalid request',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch templates',
      tags: ['templates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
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
            'application/json': { schema: resolver(toStandardSchemaV1(TemplatesResponseSchema)) },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Create template',
      tags: ['templates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountId: Type.String() }))),
    validator('json', toStandardSchemaV1(TemplateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/templates/:templateId',
    describeRoute({
      operationId: 'templates.fetch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TemplateResponseSchema)) },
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
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), templateId: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(TemplateResponseSchema)) },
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
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), templateId: Type.String() })),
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
                toStandardSchemaV1(Type.Object({ success: Type.Optional(Type.Boolean()) })),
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
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), templateId: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(WebhooksResponseSchema)) },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Fetch active webhooks',
      tags: ['webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountId: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(WebhookResponseSchema)) },
          },
          description: 'successful operation',
        },
      },
      security: [{ sakari_auth: [] }],
      summary: 'Subscribe to message events',
      tags: ['webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ accountId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          eventTypes: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('contact-created'),
                Type.Literal('contact-updated'),
                Type.Literal('contact-removed'),
                Type.Literal('message-received'),
                Type.Literal('message-sent'),
                Type.Literal('message-status'),
                Type.Literal('conversation-started'),
                Type.Literal('contact-opt-out'),
                Type.Literal('contact-opt-in'),
                Type.Literal('list-opt-out'),
                Type.Literal('list-opt-in'),
              ]),
            ),
          ),
          url: Type.Optional(
            Type.String({ format: 'uri', examples: ['https://myserver.com/send/callback/here'] }),
          ),
          callbackUrl: Type.Unknown(),
        }),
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
      toStandardSchemaV1(Type.Object({ accountId: Type.String(), url: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ShareFileResponseSchema)) },
          },
          description: 'successful operation',
        },
        '4XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'invalid request',
        },
        '5XX': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'invalid request',
        },
      },
      security: [{ sakari_auth: [] }],
      summary:
        'Share file - use to host a file and generate a short link to be used directly in a message or as a link to media for a MMS',
      tags: ['tools'],
    }),
    validator('form', toStandardSchemaV1(Type.Object({ media: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
