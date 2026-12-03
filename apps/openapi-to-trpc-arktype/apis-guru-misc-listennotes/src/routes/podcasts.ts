import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeletePodcastResponseSchema,
  GetPodcastRecommendationsResponseSchema,
  GetPodcastsInBatchResponseSchema,
  PodcastAudienceResponseSchema,
  PodcastFullSchema,
  SubmitPodcastResponseSchema,
} from '../components'

const t = initTRPC.create()

export const podcastsRouter = t.router({
  postPodcasts: t.procedure.output(GetPodcastsInBatchResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPodcastsSubmit: t.procedure.output(SubmitPodcastResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPodcastsId: t.procedure
    .input(
      type({
        id: 'string',
        'next_episode_pub_date?': 'number.integer',
        'sort?': "'recent_first' | 'oldest_first'",
      }),
    )
    .output(PodcastFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePodcastsId: t.procedure
    .input(type({ id: 'string', 'reason?': 'string' }))
    .output(DeletePodcastResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPodcastsIdAudience: t.procedure
    .input(type({ id: 'string' }))
    .output(PodcastAudienceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPodcastsIdRecommendations: t.procedure
    .input(type({ id: 'string', 'safe_mode?': '0 | 1' }))
    .output(GetPodcastRecommendationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
