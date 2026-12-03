import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(type({ 'page[size]?': 'number.integer' }))
    .output(ListTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
