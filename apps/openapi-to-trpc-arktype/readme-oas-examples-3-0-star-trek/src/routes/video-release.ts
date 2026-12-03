import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VideoReleaseBaseResponseSchema, VideoReleaseFullResponseSchema } from '../components'

const t = initTRPC.create()

export const videoReleaseRouter = t.router({
  getVideoRelease: t.procedure
    .input(type({ uid: 'string', 'apiKey?': 'string' }))
    .output(VideoReleaseFullResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideoReleaseSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'apiKey?': 'string',
      }),
    )
    .output(VideoReleaseBaseResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVideoReleaseSearch: t.procedure
    .input(
      type({
        'pageNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': 'string',
        'apiKey?': 'string',
      }),
    )
    .output(VideoReleaseBaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
