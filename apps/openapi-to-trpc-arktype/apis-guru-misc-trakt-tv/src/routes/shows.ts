import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const showsRouter = t.router({
  getShowsAnticipated: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsCollectedPeriod: t.procedure
    .input(type({ period: "'daily' | 'weekly' | 'monthly' | 'yearly' | 'all'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsPlayedPeriod: t.procedure
    .input(type({ period: "'daily' | 'weekly' | 'monthly' | 'yearly' | 'all'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsPopular: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsRecommendedPeriod: t.procedure
    .input(type({ period: "'daily' | 'weekly' | 'monthly' | 'yearly' | 'all'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsTrending: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsUpdatesIdStartDate: t.procedure.input(type({ start_date: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsUpdatesStartDate: t.procedure.input(type({ start_date: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsWatchedPeriod: t.procedure
    .input(type({ period: "'daily' | 'weekly' | 'monthly' | 'yearly' | 'all'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdAliases: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdCertifications: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdCommentsSort: t.procedure
    .input(
      type({
        id: 'string',
        sort: "'newest' | 'oldest' | 'likes' | 'replies' | 'highest' | 'lowest' | 'plays' | 'watched'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdLastEpisode: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdListsTypeSort: t.procedure
    .input(
      type({
        id: 'string',
        type: "'all' | 'personal' | 'official' | 'watchlists' | 'recommendations'",
        sort: "'popular' | 'likes' | 'comments' | 'items' | 'added' | 'updated'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdNextEpisode: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdPeople: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdProgressCollection: t.procedure
    .input(
      type({
        id: 'string',
        'hidden?': 'string',
        'specials?': 'string',
        'count_specials?': 'string',
        body: "'aired' | 'collected'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdProgressWatched: t.procedure
    .input(
      type({
        id: 'string',
        'hidden?': 'string',
        'specials?': 'string',
        'count_specials?': 'string',
        body: "'aired' | 'watched'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShowsIdProgressWatchedReset: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteShowsIdProgressWatchedReset: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdRatings: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdRelated: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdSeasons: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdSeasonsSeason: t.procedure
    .input(type({ id: 'string', season: 'number.integer', 'translations?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonCommentsSort: t.procedure
    .input(
      type({
        id: 'string',
        season: 'number.integer',
        sort: "'newest' | 'oldest' | 'likes' | 'replies' | 'highest' | 'lowest' | 'plays' | 'watched'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisode: t.procedure
    .input(type({ id: 'string', season: 'number.integer', episode: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeCommentsSort: t.procedure
    .input(
      type({
        id: 'string',
        season: 'number.integer',
        episode: 'number.integer',
        sort: "'newest' | 'oldest' | 'likes' | 'replies' | 'highest' | 'lowest' | 'plays'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeListsTypeSort: t.procedure
    .input(
      type({
        id: 'string',
        season: 'number.integer',
        episode: 'number.integer',
        type: "'all' | 'personal' | 'official' | 'watchlists'",
        sort: "'popular' | 'likes' | 'comments' | 'items' | 'added' | 'updated'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodePeople: t.procedure
    .input(type({ id: 'string', season: 'number.integer', episode: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeRatings: t.procedure
    .input(type({ id: 'string', season: 'number.integer', episode: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeStats: t.procedure
    .input(type({ id: 'string', season: 'number.integer', episode: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeTranslationsLanguage: t.procedure
    .input(
      type({
        id: 'string',
        season: 'number.integer',
        episode: 'number.integer',
        language: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonEpisodesEpisodeWatching: t.procedure
    .input(type({ id: 'string', season: 'number.integer', episode: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonListsTypeSort: t.procedure
    .input(
      type({
        id: 'string',
        season: 'number.integer',
        type: "'all' | 'personal' | 'official' | 'watchlists'",
        sort: "'popular' | 'likes' | 'comments' | 'items' | 'added' | 'updated'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonPeople: t.procedure
    .input(type({ id: 'string', season: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonRatings: t.procedure
    .input(type({ id: 'string', season: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonStats: t.procedure
    .input(type({ id: 'string', season: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonTranslationsLanguage: t.procedure
    .input(type({ id: 'string', season: 'number.integer', language: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdSeasonsSeasonWatching: t.procedure
    .input(type({ id: 'string', season: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdStats: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdStudios: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShowsIdTranslationsLanguage: t.procedure
    .input(type({ id: 'string', language: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsIdWatching: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
