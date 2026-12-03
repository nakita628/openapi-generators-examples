import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const categorizedObjectNamesRouter = t.router({
  getCategorizedObjectNames: t.procedure
    .input(type({ 'object_type?': 'string | null' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
