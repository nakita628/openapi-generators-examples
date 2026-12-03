import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const moviesRouter = t.router({
  getMoviesAnticipated: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesBoxoffice: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesCollectedPeriod: t.procedure
    .input(type({ period: "'daily' | 'weekly' | 'monthly' | 'yearly' | 'all'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesPlayedPeriod: t.procedure
    .input(type({ period: "'daily' | 'weekly' | 'monthly' | 'yearly' | 'all'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesPopular: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesRecommendedPeriod: t.procedure
    .input(type({ period: "'daily' | 'weekly' | 'monthly' | 'yearly' | 'all'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesTrending: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesUpdatesIdStartDate: t.procedure.input(type({ start_date: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesUpdatesStartDate: t.procedure.input(type({ start_date: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesWatchedPeriod: t.procedure
    .input(type({ period: "'daily' | 'weekly' | 'monthly' | 'yearly' | 'all'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesIdAliases: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesIdCommentsSort: t.procedure
    .input(
      type({
        id: 'string',
        sort: "'newest' | 'oldest' | 'likes' | 'replies' | 'highest' | 'lowest' | 'plays'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesIdListsTypeSort: t.procedure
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
  getMoviesIdPeople: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesIdRatings: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesIdRelated: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesIdReleasesCountry: t.procedure
    .input(type({ id: 'string', country: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesIdStats: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesIdStudios: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMoviesIdTranslationsLanguage: t.procedure
    .input(type({ id: 'string', language: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesIdWatching: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
