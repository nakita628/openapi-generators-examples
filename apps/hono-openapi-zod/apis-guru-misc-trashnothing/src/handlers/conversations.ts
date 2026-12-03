import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  conversations: z.array(ConversationSchema).exactOptional(),
                  num_unread: z
                    .int()
                    .meta({
                      description:
                        'If the include_num_unread parameter is set to 1, this will be set to the total number of conversations that have unread messages matching the query parameters of the request.  If the include_num_unread parameter is set to 0, this will be null.\n',
                    })
                    .exactOptional(),
                  page: z.int().exactOptional(),
                  per_page: z.int().exactOptional(),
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
      z.object({
        category: z.string().default('inbox').exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(30),
          )
          .default(10)
          .exactOptional(),
        num_messages: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(30),
          )
          .default(10)
          .exactOptional(),
        include_num_unread: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        device_pixel_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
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
      z.object({
        message_id: z
          .string()
          .meta({
            description:
              'The message_id of the most recent message from the conversations that the client has downloaded.',
          }),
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
      z.object({
        message_id: z
          .string()
          .meta({
            description:
              'The message_id of the most recent message from the conversations that the client has downloaded.',
          }),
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
                z.object({
                  conversations: z.array(ConversationSchema).exactOptional(),
                  page: z.int().exactOptional(),
                  per_page: z.int().exactOptional(),
                  search: z.string().exactOptional(),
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
      z.object({
        search: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(30),
          )
          .default(10)
          .exactOptional(),
        device_pixel_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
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
    validator('param', z.object({ conversation_id: z.string() })),
    validator('query', z.object({ message_id: z.string() })),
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
    validator('param', z.object({ conversation_id: z.string() })),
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
    validator('param', z.object({ conversation_id: z.string() })),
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
    validator('param', z.object({ conversation_id: z.string() })),
    validator(
      'form',
      z.object({
        message_id: z
          .string()
          .meta({
            description:
              'The ID of the newest message in the conversation that the current user has read.',
          }),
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
                z.object({
                  conversation: ConversationSchema.exactOptional(),
                  messages: z.array(MessageSchema).exactOptional(),
                  page: z.int().exactOptional(),
                  per_page: z.int().exactOptional(),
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
    validator('param', z.object({ conversation_id: z.string() })),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(30),
          )
          .default(10)
          .exactOptional(),
        device_pixel_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .exactOptional(),
        include_conversation: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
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
    validator('param', z.object({ conversation_id: z.string() })),
    validator(
      'form',
      z.object({
        content: z.string().meta({ description: 'The content of the reply.' }),
        device_pixel_ratio: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(1)
          .meta({
            description:
              'Client device pixel ratio used to determine thumbnail size (default 1.0).',
          })
          .exactOptional(),
        photo_ids: z
          .string()
          .meta({
            description:
              'A comma separated list of the IDs of the photos that should be attached to this message.',
          })
          .exactOptional(),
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
    validator('param', z.object({ conversation_id: z.string() })),
    validator(
      'form',
      z.object({
        reason: z
          .string()
          .meta({ description: 'A user provided reason why the conversation is being reported.' }),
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
    validator('param', z.object({ conversation_id: z.string() })),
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
    validator('param', z.object({ conversation_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
