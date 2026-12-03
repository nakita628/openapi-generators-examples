import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AnchoreImageTagSummaryListSchema } from '../components'

const t = initTRPC.create()

export const summariesRouter = t.router({
  getSummariesImagetags: t.procedure
    .input(type({ 'image_status?': type("'all' | 'active' | 'deleting'").array() }))
    .output(AnchoreImageTagSummaryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
