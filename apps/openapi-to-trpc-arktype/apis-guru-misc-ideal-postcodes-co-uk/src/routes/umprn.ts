import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ApiKeyParamSchema, FilterParamSchema, UMPRNResponseSchema } from '../components'

const t = initTRPC.create()

export const umprnRouter = t.router({
  getUmprnUmprn: t.procedure
    .input(type({ umprn: 'string', 'api_key?': ApiKeyParamSchema, 'filter?': FilterParamSchema }))
    .output(UMPRNResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
