import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnimeCharactersSchema,
  AnimeEpisodeSchema,
  AnimeEpisodesSchema,
  AnimeFullSchema,
  AnimeNewsSchema,
  AnimeReviewsSchema,
  AnimeSchema,
  AnimeSearchQueryOrderbySchema,
  AnimeSearchQueryRatingSchema,
  AnimeSearchQueryStatusSchema,
  AnimeSearchQueryTypeSchema,
  AnimeSearchSchema,
  AnimeStaffSchema,
  AnimeStatisticsSchema,
  AnimeThemesSchema,
  AnimeUserupdatesSchema,
  AnimeVideosEpisodesSchema,
  AnimeVideosSchema,
  EntryRecommendationsSchema,
  ExternalLinksSchema,
  ForumSchema,
  MoreinfoSchema,
  PicturesVariantsSchema,
  RelationSchema,
  SearchQuerySortSchema,
} from '../components'

const t = initTRPC.create()

export const animeRouter = t.router({
  getAnimeIdFull: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': AnimeFullSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': AnimeSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdCharacters: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(AnimeCharactersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdStaff: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(AnimeStaffSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdEpisodes: t.procedure
    .input(type({ id: 'number.integer', 'page?': 'number.integer' }))
    .output(AnimeEpisodesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdEpisodesEpisode: t.procedure
    .input(type({ id: 'number.integer', episode: 'number.integer' }))
    .output(type({ 'data?': AnimeEpisodeSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdNews: t.procedure
    .input(type({ id: 'number.integer', 'page?': 'number.integer' }))
    .output(AnimeNewsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdForum: t.procedure
    .input(type({ id: 'number.integer', 'filter?': "'all' | 'episode' | 'other'" }))
    .output(ForumSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdVideos: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(AnimeVideosSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdVideosEpisodes: t.procedure
    .input(type({ id: 'number.integer', 'page?': 'number.integer' }))
    .output(AnimeVideosEpisodesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdPictures: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(PicturesVariantsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdStatistics: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(AnimeStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdMoreinfo: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(MoreinfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdRecommendations: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(EntryRecommendationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdUserupdates: t.procedure
    .input(type({ id: 'number.integer', 'page?': 'number.integer' }))
    .output(AnimeUserupdatesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdReviews: t.procedure
    .input(
      type({
        id: 'number.integer',
        'page?': 'number.integer',
        'preliminary?': 'boolean',
        'spoilers?': 'boolean',
      }),
    )
    .output(AnimeReviewsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdRelations: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': type(RelationSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdThemes: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(AnimeThemesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdExternal: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ExternalLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnimeIdStreaming: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ExternalLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnime: t.procedure
    .input(
      type({
        'unapproved?': 'boolean',
        'page?': 'number.integer',
        'limit?': 'number.integer',
        'q?': 'string',
        'type?': AnimeSearchQueryTypeSchema,
        'score?': 'number',
        'min_score?': 'number',
        'max_score?': 'number',
        'status?': AnimeSearchQueryStatusSchema,
        'rating?': AnimeSearchQueryRatingSchema,
        'sfw?': 'boolean',
        'genres?': 'string',
        'genres_exclude?': 'string',
        'order_by?': AnimeSearchQueryOrderbySchema,
        'sort?': SearchQuerySortSchema,
        'letter?': 'string',
        'producers?': 'string',
        'start_date?': 'string',
        'end_date?': 'string',
      }),
    )
    .output(AnimeSearchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
