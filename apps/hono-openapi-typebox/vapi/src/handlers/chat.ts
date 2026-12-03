import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ChatSchema,
  CreateChatDTOSchema,
  ChatPaginatedResponseSchema,
  CreateChatStreamResponseSchema,
  OpenAIResponsesRequestSchema,
  ResponseObjectSchema,
  ResponseTextDeltaEventSchema,
  ResponseTextDoneEventSchema,
  ResponseCompletedEventSchema,
  ResponseErrorEventSchema,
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

export const chatHandler = new Hono()
  .get(
    '/chat',
    describeRoute({
      operationId: 'ChatController_listChats',
      summary: 'List Chats',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChatPaginatedResponseSchema)),
            },
          },
        },
      },
      tags: ['Chats'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          assistantId: Type.Optional(Type.String()),
          assistantIdAny: Type.Optional(
            Type.String({ examples: ['assistant-1,assistant-2,assistant-3'] }),
          ),
          squadId: Type.Optional(Type.String()),
          sessionId: Type.Optional(Type.String()),
          previousChatId: Type.Optional(Type.String()),
          idAny: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortOrder: Type.Optional(Type.Union([Type.Literal('ASC'), Type.Literal('DESC')])),
          sortBy: Type.Optional(
            Type.Union([Type.Literal('createdAt'), Type.Literal('duration'), Type.Literal('cost')]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          createdAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          createdAtLe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLt: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtGe: Type.Optional(Type.String({ format: 'date-time' })),
          updatedAtLe: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat',
    describeRoute({
      operationId: 'ChatController_createChat',
      summary: 'Create Chat',
      description:
        'Creates a new chat with optional SMS delivery via transport field. Requires at least one of: assistantId/assistant, sessionId, or previousChatId. Note: sessionId and previousChatId are mutually exclusive. Transport field enables SMS delivery with two modes: (1) New conversation - provide transport.phoneNumberId and transport.customer to create a new session, (2) Existing conversation - provide sessionId to use existing session data. Cannot specify both sessionId and transport fields together. The transport.useLLMGeneratedMessageForOutbound flag controls whether input is processed by LLM (true, default) or forwarded directly as SMS (false).',
      responses: {
        '200': {
          description: 'Chat response - either non-streaming chat or streaming',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([ChatSchema, CreateChatStreamResponseSchema])),
              ),
            },
          },
        },
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
      },
      tags: ['Chats'],
      security: [{ bearer: [] }],
    }),
    validator('json', toStandardSchemaV1(CreateChatDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chat/:id',
    describeRoute({
      operationId: 'ChatController_getChat',
      summary: 'Get Chat',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ChatSchema)) } },
        },
      },
      tags: ['Chats'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/chat/:id',
    describeRoute({
      operationId: 'ChatController_deleteChat',
      summary: 'Delete Chat',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ChatSchema)) } },
        },
      },
      tags: ['Chats'],
      security: [{ bearer: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chat/responses',
    describeRoute({
      operationId: 'ChatController_createOpenAIChat',
      summary: 'Create Chat (OpenAI Compatible)',
      responses: {
        '200': {
          description: 'OpenAI Responses API format - either non-streaming or streaming',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    ResponseObjectSchema,
                    ResponseTextDeltaEventSchema,
                    ResponseTextDoneEventSchema,
                    ResponseCompletedEventSchema,
                    ResponseErrorEventSchema,
                  ]),
                ),
              ),
            },
          },
        },
        '201': {
          description: '',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
      },
      tags: ['Chats'],
      security: [{ bearer: [] }],
    }),
    validator('json', toStandardSchemaV1(OpenAIResponsesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
