import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  APIErrorSchema,
  GetReactionsResponseSchema,
  GetRepliesResponseSchema,
  MessageActionRequestSchema,
  MessageResponseSchema,
  MessageWithPendingMetadataResponseSchema,
  ReactionRemovalResponseSchema,
  ReactionResponseSchema,
  SendReactionRequestSchema,
  TranslateMessageRequestSchema,
  UpdateMessagePartialRequestSchema,
  UpdateMessageRequestSchema,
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

export const messagesHandler = new Hono()
  .get(
    '/messages/:id',
    describeRoute({
      description: 'Returns message by ID',
      operationId: 'GetMessage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MessageWithPendingMetadataResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Get message',
      tags: ['Messages'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/messages/:id',
    describeRoute({
      description: 'Updates certain fields of the message',
      operationId: 'UpdateMessagePartial',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Partially message update',
      tags: ['Messages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateMessagePartialRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/:id',
    describeRoute({
      description: 'Updates message with new data',
      operationId: 'UpdateMessage',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Update message',
      tags: ['Messages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messages/:id',
    describeRoute({
      description: 'Deletes message',
      operationId: 'DeleteMessage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Delete message',
      tags: ['Messages'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/:id/action',
    describeRoute({
      description: 'Executes message command action with given parameters',
      operationId: 'RunMessageAction',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Run message command action',
      tags: ['Messages'],
    }),
    validator('json', toStandardSchemaV1(MessageActionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/:id/commit',
    describeRoute({
      description: 'Commits a pending message, which will make it visible in the channel',
      operationId: 'CommitMessage',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Commit message',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/:id/reaction',
    describeRoute({
      description: 'Sends reaction to specified message',
      operationId: 'SendReaction',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ReactionResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Send reaction',
      tags: ['Messages', 'Reactions'],
    }),
    validator('json', toStandardSchemaV1(SendReactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messages/:id/reaction/:type',
    describeRoute({
      description: 'Removes user reaction from the message',
      operationId: 'DeleteReaction',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ReactionRemovalResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Delete reaction',
      tags: ['Messages', 'Reactions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:id/reactions',
    describeRoute({
      description: 'Returns list of reactions of specific message',
      operationId: 'GetReactions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetReactionsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Get reactions',
      tags: ['Messages', 'Reactions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/messages/:id/translate',
    describeRoute({
      description: 'Translates message to a given language using automated translation software',
      operationId: 'TranslateMessage',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(MessageResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Translate message',
      tags: ['Messages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(TranslateMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/:parent_id/replies',
    describeRoute({
      description: 'Returns replies (thread) of the message',
      operationId: 'GetReplies',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetRepliesResponseSchema)) },
          },
          description: 'Successful response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Bad request',
        },
        '429': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
          description: 'Too many requests',
          headers: {
            'X-RateLimit-Limit': {
              description: 'The number of allowed requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Remaining': {
              description: 'The number of remaining requests in the current period',
              schema: { type: 'integer' },
            },
            'X-RateLimit-Reset': {
              description: 'Timestamp when number of requests will be reset',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Get replies',
      tags: ['Messages'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
