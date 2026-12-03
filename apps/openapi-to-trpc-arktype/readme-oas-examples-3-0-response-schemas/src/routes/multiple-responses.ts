import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const multipleResponsesRouter = t.router({
  getMultipleResponsesObject: t.procedure
    .output(type({ 'hello?': 'string', 'there?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
