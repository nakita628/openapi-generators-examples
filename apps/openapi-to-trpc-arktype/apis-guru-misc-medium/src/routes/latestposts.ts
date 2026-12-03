import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const latestpostsRouter = t.router({
  getLatestpostsTopicSlug: t.procedure
    .input(type({ topic_slug: 'string' }))
    .output(type({ 'latestposts?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
