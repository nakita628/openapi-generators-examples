import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const valuesRouter = t.router({
  getValues: t.procedure
    .input(type({ 'language?': 'string', 'type?': 'string', 'description?': 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
