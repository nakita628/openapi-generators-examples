import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetAllStreamTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTagsStreams: t.procedure
    .input(
      type({
        'tag_id?': 'string[]',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'after?': 'string',
      }),
    )
    .output(GetAllStreamTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
