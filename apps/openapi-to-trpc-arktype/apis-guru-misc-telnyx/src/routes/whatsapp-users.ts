import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WhatsAppUserSchema } from '../components'

const t = initTRPC.create()

export const whatsappUsersRouter = t.router({
  getWhatsappUsersWhatsappUserId: t.procedure
    .input(type({ whatsapp_user_id: 'string' }))
    .output(type({ 'data?': WhatsAppUserSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWhatsappUsersWhatsappUserId: t.procedure
    .input(
      type({
        whatsapp_user_id: 'string',
        webhook_url: type('string').describe(
          'The desired URL to set for your WhatsApp webhook endpoint.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
