import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    conversations: v.array(ConversationSchema),
                    num_unread: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'If the include_num_unread parameter is set to 1, this will be set to the total number of conversations that have unread messages matching the query parameters of the request.  If the include_num_unread parameter is set to 0, this will be null.\n',
                      ),
                    ),
                    page: v.pipe(v.number(), v.integer()),
                    per_page: v.pipe(v.number(), v.integer()),
                  }),
                ),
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
      v.object({
        category: v.optional(v.string(), 'inbox'),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 30 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(30),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        num_messages: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 30 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(30),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        include_num_unread: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        device_pixel_ratio: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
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
      v.object({
        message_id: v.pipe(
          v.string(),
          v.description(
            'The message_id of the most recent message from the conversations that the client has downloaded.',
          ),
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
      v.object({
        message_id: v.pipe(
          v.string(),
          v.description(
            'The message_id of the most recent message from the conversations that the client has downloaded.',
          ),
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
                v.partial(
                  v.object({
                    conversations: v.array(ConversationSchema),
                    page: v.pipe(v.number(), v.integer()),
                    per_page: v.pipe(v.number(), v.integer()),
                    search: v.string(),
                  }),
                ),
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
      v.object({
        search: v.string(),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 30 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(30),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        device_pixel_ratio: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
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
    validator('param', v.object({ conversation_id: v.string() })),
    validator('query', v.object({ message_id: v.string() })),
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
    validator('param', v.object({ conversation_id: v.string() })),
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
    validator('param', v.object({ conversation_id: v.string() })),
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
    validator('param', v.object({ conversation_id: v.string() })),
    validator(
      'form',
      v.object({
        message_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the newest message in the conversation that the current user has read.',
          ),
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
                v.partial(
                  v.object({
                    conversation: ConversationSchema,
                    messages: v.array(MessageSchema),
                    page: v.pipe(v.number(), v.integer()),
                    per_page: v.pipe(v.number(), v.integer()),
                  }),
                ),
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
    validator('param', v.object({ conversation_id: v.string() })),
    validator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 30 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(30),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        device_pixel_ratio: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        include_conversation: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
    validator('param', v.object({ conversation_id: v.string() })),
    validator(
      'form',
      v.object({
        content: v.pipe(v.string(), v.description('The content of the reply.')),
        device_pixel_ratio: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '1',
          ),
          v.description(
            'Client device pixel ratio used to determine thumbnail size (default 1.0).',
          ),
          v.metadata({ default: 1 }),
        ),
        photo_ids: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A comma separated list of the IDs of the photos that should be attached to this message.',
            ),
          ),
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
    validator('param', v.object({ conversation_id: v.string() })),
    validator(
      'form',
      v.object({
        reason: v.pipe(
          v.string(),
          v.description('A user provided reason why the conversation is being reported.'),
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
    validator('param', v.object({ conversation_id: v.string() })),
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
    validator('param', v.object({ conversation_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
