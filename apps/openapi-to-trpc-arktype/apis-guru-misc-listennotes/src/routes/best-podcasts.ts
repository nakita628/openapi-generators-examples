import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BestPodcastsResponseSchema } from '../components'

const t = initTRPC.create()

export const bestPodcastsRouter = t.router({
  getBestPodcasts: t.procedure
    .input(
      type({
        'genre_id?': 'string',
        'page?': 'number.integer',
        'region?': 'string',
        'publisher_region?': 'string',
        'language?': 'string',
        'sort?':
          "'recent_added_first' | 'oldest_added_first' | 'recent_published_first' | 'oldest_published_first' | 'listen_score'",
        'safe_mode?': '0 | 1',
      }),
    )
    .output(BestPodcastsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
