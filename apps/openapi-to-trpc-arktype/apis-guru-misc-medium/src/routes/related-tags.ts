import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const relatedTagsRouter = t.router({
  getRelatedTagsTag: t.procedure
    .input(type({ tag: 'string' }))
    .output(type({ 'given_tag?': 'string', 'related_tags?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
