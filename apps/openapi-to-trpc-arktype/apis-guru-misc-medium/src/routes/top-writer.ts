import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const topWriterRouter = t.router({
  getTopWriterTopicSlug: t.procedure
    .input(type({ topic_slug: 'string', 'count?': 'number.integer' }))
    .output(type({ 'top_writers?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
