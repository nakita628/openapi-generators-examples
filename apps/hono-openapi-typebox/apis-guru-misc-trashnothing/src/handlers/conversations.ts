import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ConversationSchema, MessageSchema } from '../components'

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
                toStandardSchemaV1(
                  Type.Object({
                    conversations: Type.Optional(Type.Array(ConversationSchema)),
                    num_unread: Type.Optional(
                      Type.Integer({
                        description:
                          'If the include_num_unread parameter is set to 1, this will be set to the total number of conversations that have unread messages matching the query parameters of the request.  If the include_num_unread parameter is set to 0, this will be null.\n',
                      }),
                    ),
                    page: Type.Optional(Type.Integer()),
                    per_page: Type.Optional(Type.Integer()),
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
      toStandardSchemaV1(
        Type.Object({
          category: Type.Optional(Type.String({ default: 'inbox' })),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 30,
                () => 'must be <= 30',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          num_messages: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 30,
                () => 'must be <= 30',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_num_unread: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          device_pixel_ratio: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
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
      toStandardSchemaV1(
        Type.Object({
          message_id: Type.String({
            description:
              'The message_id of the most recent message from the conversations that the client has downloaded.',
          }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          message_id: Type.String({
            description:
              'The message_id of the most recent message from the conversations that the client has downloaded.',
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    conversations: Type.Optional(Type.Array(ConversationSchema)),
                    page: Type.Optional(Type.Integer()),
                    per_page: Type.Optional(Type.Integer()),
                    search: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          search: Type.String(),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 30,
                () => 'must be <= 30',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          device_pixel_ratio: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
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
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ message_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          message_id: Type.String({
            description:
              'The ID of the newest message in the conversation that the current user has read.',
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    conversation: Type.Optional(ConversationSchema),
                    messages: Type.Optional(Type.Array(MessageSchema)),
                    page: Type.Optional(Type.Integer()),
                    per_page: Type.Optional(Type.Integer()),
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
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 30,
                () => 'must be <= 30',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          device_pixel_ratio: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          include_conversation: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
  .post(
    '/conversations/:conversation_id/reply',
    describeRoute({
      operationId: 'reply_to_conversation',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MessageSchema)) } },
          description: 'The new message sent to the conversation.',
        },
        '400': { description: 'Invalid parameters or duplicate reply or conversation is blocked.' },
        '403': { description: "The user doesn't have permission to reply to the conversation." },
        '404': { description: 'Conversation not found.' },
      },
      summary: 'Reply to conversation',
      tags: ['messages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          content: Type.String({ description: 'The content of the reply.' }),
          device_pixel_ratio: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '1',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          photo_ids: Type.Optional(
            Type.String({
              description:
                'A comma separated list of the IDs of the photos that should be attached to this message.',
            }),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          reason: Type.String({
            description: 'A user provided reason why the conversation is being reported.',
          }),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ conversation_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
