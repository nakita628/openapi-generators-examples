import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSchema, VideoSchema } from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTagsWord: t.procedure
    .input(type({ word: 'string' }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsWordVideos: t.procedure
    .input(
      type({
        word: 'string',
        'direction?': "'asc' | 'desc'",
        'page?': 'number',
        'per_page?': 'number',
        'sort?': "'created_time' | 'duration' | 'name'",
      }),
    )
    .output(type(VideoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
