import { initTRPC, TRPCError } from '@trpc/server'
import { ApiKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const devFetchApiKeyRouter = t.router({
  postDevFetchApiKey: t.procedure.output(ApiKeyResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
