import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TopSearchesSchema } from '../components'

const t = initTRPC.create()

export const topSearchesRouter = t.router({
  getTopSearches: t.procedure
    .input(type({ 'locale?': 'string | null' }))
    .output(TopSearchesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
