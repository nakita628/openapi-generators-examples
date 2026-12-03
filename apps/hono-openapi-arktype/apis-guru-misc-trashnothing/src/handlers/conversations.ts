import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ConversationSchema, MessageSchema } from '../components'

export const conversationsHandler = new Hono()
  .get(
    '/conversations',
    describeRoute({
      operationId: 'get_conversations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'conversations?': type(ConversationSchema).array(),
                  'num_unread?': type('number.integer').describe(
                    'If the include_num_unread parameter is set to 1, this will be set to the total number of conversations that have unread messages matching the query parameters of the request.  If the include_num_unread parameter is set to 0, this will be null.\n',
                  ),
                  'page?': 'number.integer',
                  'per_page?': 'number.integer',
                }),
              ),
            },
          },
          description: 'The conversations and paging data.',
        },
        '400': { description: 'Invalid parameters.' },
      },
      summary: 'List conversations',
      tags: ['messages'],
    }),
    validator(
      'query',
      type({
        'category?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 30'),
        'num_messages?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 30'),
        'include_num_unread?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/archive-all',
    describeRoute({
      operationId: 'archive_all_conversations',
      responses: {
        '200': { description: 'Conversations archived.' },
        '400': { description: 'Invalid message_id.' },
      },
      summary: 'Archive all conversations',
      tags: ['messages'],
    }),
    validator(
      'form',
      type({
        message_id: type('string').describe(
          'The message_id of the most recent message from the conversations that the client has downloaded.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/mark-all-read',
    describeRoute({
      operationId: 'mark_all_conversations_read',
      responses: {
        '200': { description: 'Conversations marked as read.' },
        '400': { description: 'Invalid message_id.' },
      },
      summary: 'Mark all conversations as read',
      tags: ['messages'],
    }),
    validator(
      'form',
      type({
        message_id: type('string').describe(
          'The message_id of the most recent message from the conversations that the client has downloaded.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/search',
    describeRoute({
      description: 'Searches all conversations except blocked conversations.',
      operationId: 'search_conversations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'conversations?': type(ConversationSchema).array(),
                  'page?': 'number.integer',
                  'per_page?': 'number.integer',
                  'search?': 'string',
                }),
              ),
            },
          },
          description: 'The conversations and paging data.',
        },
        '400': { description: 'Invalid parameters.' },
      },
      summary: 'Search conversations',
      tags: ['messages'],
    }),
    validator(
      'query',
      type({
        search: 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 30'),
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:conversation_id',
    describeRoute({
      operationId: 'delete_conversation',
      responses: {
        '200': { description: 'Conversation deleted.' },
        '400': { description: 'Invalid parameters.' },
        '403': { description: "The user doesn't have permission to modify this conversation." },
        '404': { description: 'Conversation or message not found.' },
      },
      summary: 'Delete conversation',
      tags: ['messages'],
    }),
    validator('param', type({ conversation_id: 'string' })),
    validator('query', type({ message_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id/archive',
    describeRoute({
      operationId: 'archive_conversation',
      responses: {
        '200': { description: 'Conversation archived.' },
        '403': { description: "The user doesn't have permission to modify this conversation." },
        '404': { description: 'Conversation not found.' },
      },
      summary: 'Archive conversation',
      tags: ['messages'],
    }),
    validator('param', type({ conversation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id/block',
    describeRoute({
      operationId: 'block_conversation',
      responses: {
        '200': { description: 'Conversation blocked.' },
        '400': { description: 'Conversations with moderators cannot be blocked.' },
        '403': { description: "The user doesn't have permission to modify this conversation." },
        '404': { description: 'Conversation not found.' },
      },
      summary: 'Block conversation',
      tags: ['messages'],
    }),
    validator('param', type({ conversation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id/mark-read',
    describeRoute({
      operationId: 'mark_conversation_read',
      responses: {
        '200': { description: 'Conversation marked as read.' },
        '400': { description: 'Invalid parameters.' },
        '403': { description: "The user doesn't have permission to modify this conversation." },
        '404': { description: 'Conversation or message not found.' },
      },
      summary: 'Mark conversation as read',
      tags: ['messages'],
    }),
    validator('param', type({ conversation_id: 'string' })),
    validator(
      'form',
      type({
        message_id: type('string').describe(
          'The ID of the newest message in the conversation that the current user has read.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:conversation_id/messages',
    describeRoute({
      operationId: 'get_conversation_messages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'conversation?': ConversationSchema,
                  'messages?': type(MessageSchema).array(),
                  'page?': 'number.integer',
                  'per_page?': 'number.integer',
                }),
              ),
            },
          },
          description:
            'The messages and page data.  The conversation data is optional and is only returned if the include_conversation parameter is set.\n',
        },
        '400': { description: 'Invalid parameters.' },
        '403': { description: "The user doesn't have permission to access the conversation." },
        '404': { description: 'Conversation not found.' },
      },
      summary: 'List conversation messages',
      tags: ['messages'],
    }),
    validator('param', type({ conversation_id: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 30'),
        'device_pixel_ratio?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'include_conversation?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/reply',
    describeRoute({
      operationId: 'reply_to_conversation',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MessageSchema) } },
          description: 'The new message sent to the conversation.',
        },
        '400': { description: 'Invalid parameters or duplicate reply or conversation is blocked.' },
        '403': { description: "The user doesn't have permission to reply to the conversation." },
        '404': { description: 'Conversation not found.' },
      },
      summary: 'Reply to conversation',
      tags: ['messages'],
    }),
    validator('param', type({ conversation_id: 'string' })),
    validator(
      'form',
      type({
        content: type('string').describe('The content of the reply.'),
        'device_pixel_ratio?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Client device pixel ratio used to determine thumbnail size (default 1.0).'),
        'photo_ids?': type('string').describe(
          'A comma separated list of the IDs of the photos that should be attached to this message.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:conversation_id/report',
    describeRoute({
      operationId: 'report_conversation',
      responses: {
        '200': { description: 'Conversation reported.' },
        '400': { description: 'Empty reason parameter.' },
        '403': { description: "The user doesn't have permission to report the conversation." },
        '404': { description: 'Conversation not found.' },
      },
      summary: 'Report conversation',
      tags: ['messages'],
    }),
    validator('param', type({ conversation_id: 'string' })),
    validator(
      'form',
      type({
        reason: type('string').describe(
          'A user provided reason why the conversation is being reported.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id/unarchive',
    describeRoute({
      operationId: 'unarchive_conversation',
      responses: {
        '200': { description: 'Conversation unarchived.' },
        '403': { description: "The user doesn't have permission to modify this conversation." },
        '404': { description: 'Conversation not found.' },
      },
      summary: 'Unarchive conversation',
      tags: ['messages'],
    }),
    validator('param', type({ conversation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:conversation_id/unblock',
    describeRoute({
      operationId: 'unblock_conversation',
      responses: {
        '200': { description: 'Conversation unblocked.' },
        '403': { description: "The user doesn't have permission to modify this conversation." },
        '404': { description: 'Conversation not found.' },
      },
      summary: 'Unblock conversation',
      tags: ['messages'],
    }),
    validator('param', type({ conversation_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
