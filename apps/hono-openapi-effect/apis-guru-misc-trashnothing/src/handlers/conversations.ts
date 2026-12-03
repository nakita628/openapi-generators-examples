import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    conversations: Schema.optionalKey(Schema.Array(ConversationSchema)),
                    num_unread: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'If the include_num_unread parameter is set to 1, this will be set to the total number of conversations that have unread messages matching the query parameters of the request.  If the include_num_unread parameter is set to 0, this will be null.\n',
                      }),
                    ),
                    page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('inbox'))),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(30))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          num_messages: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(30))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          include_num_unread: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          device_pixel_ratio: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.String.annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.String.annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    conversations: Schema.optionalKey(Schema.Array(ConversationSchema)),
                    page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    search: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.String,
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(30))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          device_pixel_ratio: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String }))),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message_id: Schema.String.annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    conversation: Schema.optionalKey(ConversationSchema),
                    messages: Schema.optionalKey(Schema.Array(MessageSchema)),
                    page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          per_page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(30))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          device_pixel_ratio: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          include_conversation: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MessageSchema)) },
          },
          description: 'The new message sent to the conversation.',
        },
        '400': { description: 'Invalid parameters or duplicate reply or conversation is blocked.' },
        '403': { description: "The user doesn't have permission to reply to the conversation." },
        '404': { description: 'Conversation not found.' },
      },
      summary: 'Reply to conversation',
      tags: ['messages'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.String.annotate({ description: 'The content of the reply.' }),
          device_pixel_ratio: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({
              description:
                'Client device pixel ratio used to determine thumbnail size (default 1.0).',
            }),
          photo_ids: Schema.optionalKey(
            Schema.String.annotate({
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reason: Schema.String.annotate({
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ conversation_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
