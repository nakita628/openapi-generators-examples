import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PodcastSearchParamsSchema, StationSearchParamsSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV2PodcastsCategories: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2PodcastsCountries: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2PodcastsCreate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2PodcastsLanguages: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiV2PodcastsSearch: t.procedure.input(PodcastSearchParamsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2PodcastsPodcastKey: t.procedure.input(type({ podcastKey: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV2PodcastsPodcastKey: t.procedure.input(type({ podcastKey: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiV2PodcastsPodcastKey: t.procedure.input(type({ podcastKey: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2PodcastsPodcastKeyEpisodes: t.procedure
    .input(type({ podcastKey: 'string', 'limit?': 'string', 'offset?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2PodcastsPodcastKeyEpisodesCreate: t.procedure
    .input(type({ podcastKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2PodcastsPodcastKeyEpisodesEpisodeKey: t.procedure
    .input(type({ podcastKey: 'string', episodeKey: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV2PodcastsPodcastKeyEpisodesEpisodeKey: t.procedure
    .input(type({ podcastKey: 'string', episodeKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV2PodcastsPodcastKeyEpisodesEpisodeKey: t.procedure
    .input(type({ podcastKey: 'string', episodeKey: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2StationsCountries: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2StationsGenres: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2StationsLanguages: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV2StationsList: t.procedure
    .input(type({ 'page?': 'string', 'hitsPerPage?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV2StationsSearch: t.procedure.input(StationSearchParamsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
