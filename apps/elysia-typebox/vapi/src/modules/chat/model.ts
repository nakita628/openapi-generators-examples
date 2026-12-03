import { t, type UnwrapSchema } from 'elysia'
import {
  ChatSchema,
  CreateChatStreamResponseSchema,
  ResponseCompletedEventSchema,
  ResponseErrorEventSchema,
  ResponseObjectSchema,
  ResponseTextDeltaEventSchema,
  ResponseTextDoneEventSchema,
} from '../../components/schemas'

export const ChatModel = {
  ChatController_listChatsQuery: t.Object({
    id: t.Optional(t.String()),
    assistantId: t.Optional(t.String()),
    assistantIdAny: t.Optional(t.String({ example: 'assistant-1,assistant-2,assistant-3' })),
    squadId: t.Optional(t.String()),
    sessionId: t.Optional(t.String()),
    previousChatId: t.Optional(t.String()),
    idAny: t.Optional(t.String()),
    page: t.Optional(t.Number({ minimum: 1 })),
    sortOrder: t.Optional(t.UnionEnum(['ASC', 'DESC'], { default: undefined })),
    sortBy: t.Optional(t.UnionEnum(['createdAt', 'duration', 'cost'], { default: undefined })),
    limit: t.Optional(t.Number({ minimum: 0, maximum: 1000 })),
    createdAtGt: t.Optional(t.Date()),
    createdAtLt: t.Optional(t.Date()),
    createdAtGe: t.Optional(t.Date()),
    createdAtLe: t.Optional(t.Date()),
    updatedAtGt: t.Optional(t.Date()),
    updatedAtLt: t.Optional(t.Date()),
    updatedAtGe: t.Optional(t.Date()),
    updatedAtLe: t.Optional(t.Date()),
  }),
  ChatController_createChatResponse200: t.Union([ChatSchema, CreateChatStreamResponseSchema]),
  ChatController_createChatResponse201: t.Object({}),
  ChatController_getChatParams: t.Object({ id: t.String() }),
  ChatController_deleteChatParams: t.Object({ id: t.String() }),
  ChatController_createOpenAIChatResponse200: t.Union([
    ResponseObjectSchema,
    ResponseTextDeltaEventSchema,
    ResponseTextDoneEventSchema,
    ResponseCompletedEventSchema,
    ResponseErrorEventSchema,
  ]),
  ChatController_createOpenAIChatResponse201: t.Object({}),
} as const

export type ChatModel = { [k in keyof typeof ChatModel]: UnwrapSchema<(typeof ChatModel)[k]> }
