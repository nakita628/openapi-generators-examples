import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateLongCodeMessageRequestSchema,
  CreateMessageRequestSchema,
  CreateNumberPoolMessageRequestSchema,
  CreateShortCodeMessageRequestSchema,
  OutboundMessagePayloadSchema,
} from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  postMessages: t.procedure
    .input(CreateMessageRequestSchema)
    .output(type({ 'data?': OutboundMessagePayloadSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesLongCode: t.procedure
    .input(CreateLongCodeMessageRequestSchema)
    .output(type({ 'data?': OutboundMessagePayloadSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesNumberPool: t.procedure
    .input(CreateNumberPoolMessageRequestSchema)
    .output(type({ 'data?': OutboundMessagePayloadSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesShortCode: t.procedure
    .input(CreateShortCodeMessageRequestSchema)
    .output(type({ 'data?': OutboundMessagePayloadSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': OutboundMessagePayloadSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
