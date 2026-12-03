import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GenreSchema,
  MovieResultSchema,
  NetworkSchema,
  PersonResultSchema,
  ProductionCompanySchema,
  SpokenLanguageSchema,
  TvResultSchema,
} from '../components'

const t = initTRPC.create()

export const discoverRouter = t.router({
  getDiscoverMovies: t.procedure
    .input(
      type({
        'page?': 'number',
        'language?': 'string',
        'genre?': 'string',
        'studio?': 'number',
        'keywords?': 'string',
        'sortBy?': 'string',
        'primaryReleaseDateGte?': 'string',
        'primaryReleaseDateLte?': 'string',
        'withRuntimeGte?': 'number',
        'withRuntimeLte?': 'number',
        'voteAverageGte?': 'number',
        'voteAverageLte?': 'number',
        'voteCountGte?': 'number',
        'voteCountLte?': 'number',
        'watchRegion?': 'string',
        'watchProviders?': 'string',
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(MovieResultSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverMoviesGenreGenreId: t.procedure
    .input(type({ genreId: 'string', 'page?': 'number', 'language?': 'string' }))
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'genre?': GenreSchema,
        'results?': type(MovieResultSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverMoviesLanguageLanguage: t.procedure
    .input(type({ language: 'string', 'page?': 'number' }))
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'language?': SpokenLanguageSchema,
        'results?': type(MovieResultSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverMoviesStudioStudioId: t.procedure
    .input(type({ studioId: 'string', 'page?': 'number', 'language?': 'string' }))
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'studio?': ProductionCompanySchema,
        'results?': type(MovieResultSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverMoviesUpcoming: t.procedure
    .input(type({ 'page?': 'number', 'language?': 'string' }))
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(MovieResultSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTv: t.procedure
    .input(
      type({
        'page?': 'number',
        'language?': 'string',
        'genre?': 'string',
        'network?': 'number',
        'keywords?': 'string',
        'sortBy?': 'string',
        'firstAirDateGte?': 'string',
        'firstAirDateLte?': 'string',
        'withRuntimeGte?': 'number',
        'withRuntimeLte?': 'number',
        'voteAverageGte?': 'number',
        'voteAverageLte?': 'number',
        'voteCountGte?': 'number',
        'voteCountLte?': 'number',
        'watchRegion?': 'string',
        'watchProviders?': 'string',
      }),
    )
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(TvResultSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTvLanguageLanguage: t.procedure
    .input(type({ language: 'string', 'page?': 'number' }))
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'language?': SpokenLanguageSchema,
        'results?': type(TvResultSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTvGenreGenreId: t.procedure
    .input(type({ genreId: 'string', 'page?': 'number', 'language?': 'string' }))
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'genre?': GenreSchema,
        'results?': type(TvResultSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTvNetworkNetworkId: t.procedure
    .input(type({ networkId: 'string', 'page?': 'number', 'language?': 'string' }))
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'network?': NetworkSchema,
        'results?': type(TvResultSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTvUpcoming: t.procedure
    .input(type({ 'page?': 'number', 'language?': 'string' }))
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(TvResultSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverTrending: t.procedure
    .input(type({ 'page?': 'number', 'language?': 'string' }))
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(
          type(type(MovieResultSchema).or(TvResultSchema)).or(PersonResultSchema),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverKeywordKeywordIdMovies: t.procedure
    .input(type({ keywordId: 'number', 'page?': 'number', 'language?': 'string' }))
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(MovieResultSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverGenresliderMovie: t.procedure
    .input(type({ 'language?': 'string' }))
    .output(type(type({ 'id?': 'number', 'backdrops?': 'string[]', 'name?': 'string' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverGenresliderTv: t.procedure
    .input(type({ 'language?': 'string' }))
    .output(type(type({ 'id?': 'number', 'backdrops?': 'string[]', 'name?': 'string' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoverWatchlist: t.procedure
    .input(type({ 'page?': 'number' }))
    .output(
      type({
        'page?': 'number',
        'totalPages?': 'number',
        'totalResults?': 'number',
        'results?': type(
          type({
            'tmdbId?': 'number',
            'ratingKey?': 'string',
            'type?': 'string',
            'title?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
