import { initTRPC, TRPCError } from '@trpc/server'
import { ApiKeyEntitySchema } from '../components'

const t = initTRPC.create()

export const apiKeyRouter = t.router({
  getApiKey: t.procedure.output(ApiKeyEntitySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiKey: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchApiKey: t.procedure.output(ApiKeyEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
