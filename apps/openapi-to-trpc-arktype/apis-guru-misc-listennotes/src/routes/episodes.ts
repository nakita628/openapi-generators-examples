import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EpisodeFullSchema,
  GetEpisodeRecommendationsResponseSchema,
  GetEpisodesInBatchResponseSchema,
} from '../components'

const t = initTRPC.create()

export const episodesRouter = t.router({
  postEpisodes: t.procedure.output(GetEpisodesInBatchResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEpisodesId: t.procedure
    .input(type({ id: 'string', 'show_transcript?': 'number.integer' }))
    .output(EpisodeFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEpisodesIdRecommendations: t.procedure
    .input(type({ id: 'string', 'safe_mode?': '0 | 1' }))
    .output(GetEpisodeRecommendationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
