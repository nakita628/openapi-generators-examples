import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateWhatsAppMessageRequestSchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const whatsappMessagesRouter = t.router({
  postWhatsappMessages: t.procedure
    .input(CreateWhatsAppMessageRequestSchema)
    .output(type({ 'data?': MessageSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWhatsappMessagesMessageId: t.procedure
    .input(
      type({
        message_id: 'string',
        status: 'string',
        whatsapp_user_id: type('string').describe("The user's WhatsApp ID."),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
