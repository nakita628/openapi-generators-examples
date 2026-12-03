import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WAAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const whatsappRouter = t.router({
  getWhatsappExternalId: t.procedure
    .input(type({ external_id: 'string' }))
    .output(WAAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
