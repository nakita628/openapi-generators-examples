import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          id: v.string(),
          assistantId: v.string(),
          assistantIdAny: v.pipe(
            v.string(),
            v.metadata({ examples: ['assistant-1,assistant-2,assistant-3'] }),
          ),
          squadId: v.string(),
          sessionId: v.string(),
          previousChatId: v.string(),
          idAny: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
          ),
          sortOrder: v.picklist(['ASC', 'DESC']),
          sortBy: v.picklist(['createdAt', 'duration', 'cost']),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(1000),
          ),
          createdAtGt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAtLt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAtGe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          createdAtLe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtGt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtLt: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtGe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          updatedAtLe: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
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
              schema: resolver(v.union([ChatSchema, CreateChatStreamResponseSchema])),
            },
          },
        },
        '201': {
          description: '',
          content: { 'application/json': { schema: resolver(v.object({})) } },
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
                v.union([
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
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
      },
      tags: ['Chats'],
      security: [{ bearer: [] }],
    }),
    validator('json', OpenAIResponsesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
