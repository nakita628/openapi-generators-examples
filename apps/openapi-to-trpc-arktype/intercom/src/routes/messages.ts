import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateMessageRequestSchema,
  MessageSchema,
  WhatsappMessageStatusListSchema,
  WhatsappMessageStatusSchema,
} from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  postMessages: t.procedure
    .input(CreateMessageRequestSchema)
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesWhatsappStatus: t.procedure
    .input(type({ message_id: 'string' }))
    .output(WhatsappMessageStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesStatus: t.procedure
    .input(
      type({
        ruleset_id: 'string',
        'per_page?': 'number.integer <= 100',
        'starting_after?': 'string',
      }),
    )
    .output(WhatsappMessageStatusListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
