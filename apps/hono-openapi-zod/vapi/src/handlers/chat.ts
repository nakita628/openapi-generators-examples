import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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

export const chatHandler = new Hono()
  .get(
    '/chat',
    describeRoute({
      operationId: 'ChatController_listChats',
      summary: 'List Chats',
      responses: {
        '200': {
          description: '',
          content: { 'application/json': { schema: resolver(ChatPaginatedResponseSchema) } },
        },
      },
      tags: ['Chats'],
      security: [{ bearer: [] }],
    }),
    validator(
      'query',
      z.object({
        id: z.string().exactOptional(),
        assistantId: z.string().exactOptional(),
        assistantIdAny: z
          .string()
          .meta({ examples: ['assistant-1,assistant-2,assistant-3'] })
          .exactOptional(),
        squadId: z.string().exactOptional(),
        sessionId: z.string().exactOptional(),
        previousChatId: z.string().exactOptional(),
        idAny: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1),
          )
          .exactOptional(),
        sortOrder: z.enum(['ASC', 'DESC']).exactOptional(),
        sortBy: z.enum(['createdAt', 'duration', 'cost']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(1000),
          )
          .exactOptional(),
        createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      }),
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
              schema: resolver(z.xor([ChatSchema, CreateChatStreamResponseSchema])),
            },
          },
        },
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
      },
      tags: ['Chats'],
      security: [{ bearer: [] }],
    }),
    validator('json', CreateChatDTOSchema),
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
          content: { 'application/json': { schema: resolver(ChatSchema) } },
        },
      },
      tags: ['Chats'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.string() })),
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
          content: { 'application/json': { schema: resolver(ChatSchema) } },
        },
      },
      tags: ['Chats'],
      security: [{ bearer: [] }],
    }),
    validator('param', z.object({ id: z.string() })),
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
                z.xor([
                  ResponseObjectSchema,
                  ResponseTextDeltaEventSchema,
                  ResponseTextDoneEventSchema,
                  ResponseCompletedEventSchema,
                  ResponseErrorEventSchema,
                ]),
              ),
            },
          },
        },
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(z.object({})) } },
        },
      },
      tags: ['Chats'],
      security: [{ bearer: [] }],
    }),
    validator('json', OpenAIResponsesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
