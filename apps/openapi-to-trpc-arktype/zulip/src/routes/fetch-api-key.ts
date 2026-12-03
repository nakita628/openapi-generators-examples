import { initTRPC, TRPCError } from '@trpc/server'
import { ApiKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const fetchApiKeyRouter = t.router({
  postFetchApiKey: t.procedure.output(ApiKeyResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
