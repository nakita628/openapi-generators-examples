import { initTRPC, TRPCError } from '@trpc/server'
import { QueryRecipientsResponseSchema } from '../components'

const t = initTRPC.create()

export const recipientsRouter = t.router({
  getRecipients: t.procedure.output(QueryRecipientsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
