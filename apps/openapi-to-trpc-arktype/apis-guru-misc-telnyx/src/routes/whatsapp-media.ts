import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UploadMediaSchema } from '../components'

const t = initTRPC.create()

export const whatsappMediaRouter = t.router({
  postWhatsappMedia: t.procedure
    .output(type({ 'data?': type(UploadMediaSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhatsappMediaWhatsappUserIdMediaId: t.procedure
    .input(type({ whatsapp_user_id: 'string', media_id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhatsappMediaWhatsappUserIdMediaId: t.procedure
    .input(type({ whatsapp_user_id: 'string', media_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
