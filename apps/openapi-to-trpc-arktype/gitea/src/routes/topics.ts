import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TopicListResponseSchema } from '../components'

const t = initTRPC.create()

export const topicsRouter = t.router({
  getTopicsSearch: t.procedure
    .input(type({ q: 'string', 'page?': 'number.integer', 'limit?': 'number.integer' }))
    .output(TopicListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
