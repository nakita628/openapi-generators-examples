import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BadRequestErrorSchema,
  PublicContactSchema,
  PublicContactRecordSchema,
  PublicConversationSchema,
  PublicMessageSchema,
  PublicInboxSchema,
  PublicContactCreateUpdatePayloadSchema,
  PublicMessageCreatePayloadSchema,
  PublicMessageUpdatePayloadSchema,
  PublicConversationCreatePayloadSchema,
} from '../components'

export const publicHandler = new Hono()
  .get(
    '/public/api/v1/inboxes/:inbox_identifier',
    describeRoute({
      tags: ['Inbox API'],
      operationId: 'get-details-of-a-inbox',
      summary: 'Inbox details',
      description: 'Get the details of an inbox',
      security: [],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PublicInboxSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The given inbox does not exist',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ inbox_identifier: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts',
    describeRoute({
      tags: ['Contacts API'],
      operationId: 'create-a-contact',
      summary: 'Create a contact',
      description: 'Create a contact',
      security: [],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PublicContactSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ inbox_identifier: v.string() })),
    validator('json', PublicContactCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier',
    describeRoute({
      tags: ['Contacts API'],
      operationId: 'get-details-of-a-contact',
      summary: 'Get a contact',
      description: 'Get the details of a contact',
      security: [],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PublicContactSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'The given contact does not exist',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ inbox_identifier: v.string(), contact_identifier: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier',
    describeRoute({
      tags: ['Contacts API'],
      operationId: 'update-a-contact',
      summary: 'Update a contact',
      description: "Update a contact's attributes",
      security: [],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PublicContactRecordSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ inbox_identifier: v.string(), contact_identifier: v.string() })),
    validator('json', PublicContactCreateUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations',
    describeRoute({
      tags: ['Conversations API'],
      operationId: 'list-all-contact-conversations',
      summary: 'List all conversations',
      description: 'List all conversations for the contact',
      security: [],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(v.array(PublicConversationSchema), v.description('Array of conversations')),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ inbox_identifier: v.string(), contact_identifier: v.string() })),
    validator('query', v.partial(v.object({ identifier_hash: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations',
    describeRoute({
      tags: ['Conversations API'],
      operationId: 'create-a-conversation',
      summary: 'Create a conversation',
      description: 'Create a conversation',
      security: [],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PublicConversationSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator('param', v.object({ inbox_identifier: v.string(), contact_identifier: v.string() })),
    validator('query', v.partial(v.object({ identifier_hash: v.string() }))),
    validator('json', PublicConversationCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id',
    describeRoute({
      tags: ['Conversations API'],
      operationId: 'get-single-conversation',
      summary: 'Get a single conversation',
      description: 'Retrieves the details of a specific conversation',
      security: [],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PublicConversationSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Conversation not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ identifier_hash: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/toggle_status',
    describeRoute({
      tags: ['Conversations API'],
      operationId: 'resolve-conversation',
      summary: 'Resolve a conversation',
      description: 'Marks a conversation as resolved',
      security: [],
      responses: {
        '200': {
          description: 'Conversation resolved successfully',
          content: { 'application/json': { schema: resolver(PublicConversationSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Conversation not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ identifier_hash: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/toggle_typing',
    describeRoute({
      tags: ['Conversations API'],
      operationId: 'toggle-typing-status',
      summary: 'Toggle typing status',
      description: 'Toggles the typing status in a conversation',
      security: [],
      responses: {
        '200': { description: 'Typing status toggled successfully' },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Conversation not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.object({ identifier_hash: v.optional(v.string()), typing_status: v.string() }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          typing_status: v.pipe(
            v.picklist(['on', 'off']),
            v.description('The typing status to set'),
            v.metadata({ examples: ['on'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/update_last_seen',
    describeRoute({
      tags: ['Conversations API'],
      operationId: 'update-last-seen',
      summary: 'Update last seen and mark messages read',
      description:
        "Updates the contact's last seen time for the conversation and marks agent messages\nsent before that time as read. Use this to send read receipts from a custom client\nbuilt on the API channel, so agents can see when the contact has read their messages.\n",
      security: [],
      responses: {
        '200': { description: 'Last seen updated successfully' },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
        '404': {
          description: 'Conversation not found',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ identifier_hash: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages',
    describeRoute({
      tags: ['Messages API'],
      operationId: 'list-all-conversation-messages',
      summary: 'List all messages',
      description: 'List all messages in the conversation',
      security: [],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                v.pipe(v.array(PublicMessageSchema), v.description('Array of messages')),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ identifier_hash: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages',
    describeRoute({
      tags: ['Messages API'],
      operationId: 'create-a-message',
      summary: 'Create a message',
      description: 'Create a message',
      security: [],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PublicMessageSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ identifier_hash: v.string() }))),
    validator('json', PublicMessageCreatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/public/api/v1/inboxes/:inbox_identifier/contacts/:contact_identifier/conversations/:conversation_id/messages/:message_id',
    describeRoute({
      tags: ['Messages API'],
      operationId: 'update-a-message',
      summary: 'Update a message',
      description: 'Update a message',
      security: [],
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(PublicMessageSchema) } },
        },
        '401': {
          description: 'Unauthorized',
          content: { 'application/json': { schema: resolver(BadRequestErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        message_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ identifier_hash: v.string() }))),
    validator('json', PublicMessageUpdatePayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
