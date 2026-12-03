import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApiKeyParamSchema, EmailResponseSchema } from '../components'

const t = initTRPC.create()

export const emailsRouter = t.router({
  getEmails: t.procedure
    .input(type({ api_key: ApiKeyParamSchema, query: 'string' }))
    .output(EmailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
