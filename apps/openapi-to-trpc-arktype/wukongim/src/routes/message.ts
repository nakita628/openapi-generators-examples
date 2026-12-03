import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EventAppendRequestSchema,
  EventAppendResponseSchema,
  EventSyncRequestSchema,
  EventSyncResponseSchema,
  MessageResponseSchema,
  MessageSearchRequestSchema,
  MessageSendRequestSchema,
  MessageSendResponseSchema,
  MessageSyncAckRequestSchema,
  MessageSyncRequestSchema,
  SuccessResponseSchema,
} from '../components'

const t = initTRPC.create()

export const messageRouter = t.router({
  postMessageSend: t.procedure
    .input(MessageSendRequestSchema)
    .output(MessageSendResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageSendbatch: t.procedure
    .input(type(MessageSendRequestSchema).array())
    .output(type(MessageSendResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageSync: t.procedure
    .input(MessageSyncRequestSchema)
    .output(type(MessageResponseSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageSyncack: t.procedure
    .input(MessageSyncAckRequestSchema)
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessage: t.procedure
    .input(MessageSearchRequestSchema)
    .output(MessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageEvent: t.procedure
    .input(EventAppendRequestSchema)
    .output(type({ 'status?': 'number.integer', 'data?': EventAppendResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessageEventsync: t.procedure
    .input(EventSyncRequestSchema)
    .output(type({ 'status?': 'number.integer', 'data?': EventSyncResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
