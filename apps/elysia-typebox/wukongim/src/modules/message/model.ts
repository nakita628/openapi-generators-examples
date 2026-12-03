import { t, type UnwrapSchema } from 'elysia'
import {
  EventAppendResponseSchema,
  EventSyncResponseSchema,
  MessageResponseSchema,
  MessageSendRequestSchema,
  MessageSendResponseSchema,
} from '../../components/schemas'

export const MessageModel = {
  postMessageSendbatchBody: t.Array(MessageSendRequestSchema),
  postMessageSendbatchResponse200: t.Array(MessageSendResponseSchema),
  postMessageSyncResponse200: t.Array(MessageResponseSchema),
  postMessageEventResponse200: t.Object({
    status: t.Optional(t.Integer({ maximum: 9007199254740991, example: 200 })),
    data: t.Optional(EventAppendResponseSchema),
  }),
  postMessageEventsyncResponse200: t.Object({
    status: t.Optional(t.Integer({ maximum: 9007199254740991, example: 200 })),
    data: t.Optional(EventSyncResponseSchema),
  }),
} as const

export type MessageModel = {
  [k in keyof typeof MessageModel]: UnwrapSchema<(typeof MessageModel)[k]>
}
