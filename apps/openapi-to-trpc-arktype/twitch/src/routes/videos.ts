import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateClipFromVODResponseSchema,
  DeleteVideosResponseSchema,
  GetVideosResponseSchema,
} from '../components'

const t = initTRPC.create()

export const videosRouter = t.router({
  postVideosClips: t.procedure
    .input(
      type({
        editor_id: 'string',
        broadcaster_id: 'string',
        vod_id: 'string',
        vod_offset: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'duration?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        title: 'string',
      }),
    )
    .output(CreateClipFromVODResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVideos: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'user_id?': 'string',
        'game_id?': 'string',
        'language?': 'string',
        'period?': "'all' | 'day' | 'month' | 'week'",
        'sort?': "'time' | 'trending' | 'views'",
        'type?': "'all' | 'archive' | 'highlight' | 'upload'",
        'first?': 'string',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(GetVideosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVideos: t.procedure
    .input(type({ id: 'string[]' }))
    .output(DeleteVideosResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
