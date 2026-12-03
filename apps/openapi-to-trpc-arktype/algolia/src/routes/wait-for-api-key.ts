import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApiKeyOperationSchema, ApiKeySchema, GetApiKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const waitForApiKeyRouter = t.router({
  getWaitForApiKey: t.procedure
    .input(type({ key: 'string', operation: ApiKeyOperationSchema, 'apiKey?': ApiKeySchema }))
    .output(GetApiKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
