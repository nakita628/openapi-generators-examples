import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const openapiRouter = t.router({
  getOpenapi: t.procedure.output(type({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
