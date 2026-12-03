import { t, type UnwrapSchema } from 'elysia'
import {
  GenreSchema,
  MovieResultSchema,
  NetworkSchema,
  PersonResultSchema,
  ProductionCompanySchema,
  SpokenLanguageSchema,
  TvResultSchema,
} from '../../components/schemas'

export const DiscoverModel = {
  getDiscoverMoviesQuery: t.Object({
    page: t.Optional(t.Number({ example: 1, default: 1 })),
    language: t.Optional(t.String({ example: 'en' })),
    genre: t.Optional(t.String({ example: 18 })),
    studio: t.Optional(t.Number({ example: 1 })),
    keywords: t.Optional(t.String({ example: '1,2' })),
    sortBy: t.Optional(t.String({ example: 'popularity.desc' })),
    primaryReleaseDateGte: t.Optional(t.String({ example: '2022-01-01' })),
    primaryReleaseDateLte: t.Optional(t.String({ example: '2023-01-01' })),
    withRuntimeGte: t.Optional(t.Number({ example: 60 })),
    withRuntimeLte: t.Optional(t.Number({ example: 120 })),
    voteAverageGte: t.Optional(t.Number({ example: 7 })),
    voteAverageLte: t.Optional(t.Number({ example: 10 })),
    voteCountGte: t.Optional(t.Number({ example: 7 })),
    voteCountLte: t.Optional(t.Number({ example: 10 })),
    watchRegion: t.Optional(t.String({ example: 'US' })),
    watchProviders: t.Optional(t.String({ example: '8|9' })),
  }),
  getDiscoverMoviesResponse200: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    totalPages: t.Optional(t.Number({ example: 20 })),
    totalResults: t.Optional(t.Number({ example: 200 })),
    results: t.Optional(t.Array(MovieResultSchema)),
  }),
  getDiscoverMoviesGenreByGenreIdParams: t.Object({ genreId: t.String({ example: '1' }) }),
  getDiscoverMoviesGenreByGenreIdQuery: t.Object({
    page: t.Optional(t.Number({ example: 1, default: 1 })),
    language: t.Optional(t.String({ example: 'en' })),
  }),
  getDiscoverMoviesGenreByGenreIdResponse200: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    totalPages: t.Optional(t.Number({ example: 20 })),
    totalResults: t.Optional(t.Number({ example: 200 })),
    genre: t.Optional(GenreSchema),
    results: t.Optional(t.Array(MovieResultSchema)),
  }),
  getDiscoverMoviesLanguageByLanguageParams: t.Object({ language: t.String({ example: 'en' }) }),
  getDiscoverMoviesLanguageByLanguageQuery: t.Object({
    page: t.Optional(t.Number({ example: 1, default: 1 })),
    language: t.Optional(t.String({ example: 'en' })),
  }),
  getDiscoverMoviesLanguageByLanguageResponse200: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    totalPages: t.Optional(t.Number({ example: 20 })),
    totalResults: t.Optional(t.Number({ example: 200 })),
    language: t.Optional(SpokenLanguageSchema),
    results: t.Optional(t.Array(MovieResultSchema)),
  }),
  getDiscoverMoviesStudioByStudioIdParams: t.Object({ studioId: t.String({ example: '1' }) }),
  getDiscoverMoviesStudioByStudioIdQuery: t.Object({
    page: t.Optional(t.Number({ example: 1, default: 1 })),
    language: t.Optional(t.String({ example: 'en' })),
  }),
  getDiscoverMoviesStudioByStudioIdResponse200: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    totalPages: t.Optional(t.Number({ example: 20 })),
    totalResults: t.Optional(t.Number({ example: 200 })),
    studio: t.Optional(ProductionCompanySchema),
    results: t.Optional(t.Array(MovieResultSchema)),
  }),
  getDiscoverMoviesUpcomingQuery: t.Object({
    page: t.Optional(t.Number({ example: 1, default: 1 })),
    language: t.Optional(t.String({ example: 'en' })),
  }),
  getDiscoverMoviesUpcomingResponse200: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    totalPages: t.Optional(t.Number({ example: 20 })),
    totalResults: t.Optional(t.Number({ example: 200 })),
    results: t.Optional(t.Array(MovieResultSchema)),
  }),
  getDiscoverTvQuery: t.Object({
    page: t.Optional(t.Number({ example: 1, default: 1 })),
    language: t.Optional(t.String({ example: 'en' })),
    genre: t.Optional(t.String({ example: 18 })),
    network: t.Optional(t.Number({ example: 1 })),
    keywords: t.Optional(t.String({ example: '1,2' })),
    sortBy: t.Optional(t.String({ example: 'popularity.desc' })),
    firstAirDateGte: t.Optional(t.String({ example: '2022-01-01' })),
    firstAirDateLte: t.Optional(t.String({ example: '2023-01-01' })),
    withRuntimeGte: t.Optional(t.Number({ example: 60 })),
    withRuntimeLte: t.Optional(t.Number({ example: 120 })),
    voteAverageGte: t.Optional(t.Number({ example: 7 })),
    voteAverageLte: t.Optional(t.Number({ example: 10 })),
    voteCountGte: t.Optional(t.Number({ example: 7 })),
    voteCountLte: t.Optional(t.Number({ example: 10 })),
    watchRegion: t.Optional(t.String({ example: 'US' })),
    watchProviders: t.Optional(t.String({ example: '8|9' })),
  }),
  getDiscoverTvResponse200: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    totalPages: t.Optional(t.Number({ example: 20 })),
    totalResults: t.Optional(t.Number({ example: 200 })),
    results: t.Optional(t.Array(TvResultSchema)),
  }),
  getDiscoverTvLanguageByLanguageParams: t.Object({ language: t.String({ example: 'en' }) }),
  getDiscoverTvLanguageByLanguageQuery: t.Object({
    page: t.Optional(t.Number({ example: 1, default: 1 })),
    language: t.Optional(t.String({ example: 'en' })),
  }),
  getDiscoverTvLanguageByLanguageResponse200: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    totalPages: t.Optional(t.Number({ example: 20 })),
    totalResults: t.Optional(t.Number({ example: 200 })),
    language: t.Optional(SpokenLanguageSchema),
    results: t.Optional(t.Array(TvResultSchema)),
  }),
  getDiscoverTvGenreByGenreIdParams: t.Object({ genreId: t.String({ example: '1' }) }),
  getDiscoverTvGenreByGenreIdQuery: t.Object({
    page: t.Optional(t.Number({ example: 1, default: 1 })),
    language: t.Optional(t.String({ example: 'en' })),
  }),
  getDiscoverTvGenreByGenreIdResponse200: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    totalPages: t.Optional(t.Number({ example: 20 })),
    totalResults: t.Optional(t.Number({ example: 200 })),
    genre: t.Optional(GenreSchema),
    results: t.Optional(t.Array(TvResultSchema)),
  }),
  getDiscoverTvNetworkByNetworkIdParams: t.Object({ networkId: t.String({ example: '1' }) }),
  getDiscoverTvNetworkByNetworkIdQuery: t.Object({
    page: t.Optional(t.Number({ example: 1, default: 1 })),
    language: t.Optional(t.String({ example: 'en' })),
  }),
  getDiscoverTvNetworkByNetworkIdResponse200: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    totalPages: t.Optional(t.Number({ example: 20 })),
    totalResults: t.Optional(t.Number({ example: 200 })),
    network: t.Optional(NetworkSchema),
    results: t.Optional(t.Array(TvResultSchema)),
  }),
  getDiscoverTvUpcomingQuery: t.Object({
    page: t.Optional(t.Number({ example: 1, default: 1 })),
    language: t.Optional(t.String({ example: 'en' })),
  }),
  getDiscoverTvUpcomingResponse200: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    totalPages: t.Optional(t.Number({ example: 20 })),
    totalResults: t.Optional(t.Number({ example: 200 })),
    results: t.Optional(t.Array(TvResultSchema)),
  }),
  getDiscoverTrendingQuery: t.Object({
    page: t.Optional(t.Number({ example: 1, default: 1 })),
    language: t.Optional(t.String({ example: 'en' })),
  }),
  getDiscoverTrendingResponse200: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    totalPages: t.Optional(t.Number({ example: 20 })),
    totalResults: t.Optional(t.Number({ example: 200 })),
    results: t.Optional(t.Array(t.Union([MovieResultSchema, TvResultSchema, PersonResultSchema]))),
  }),
  getDiscoverKeywordByKeywordIdMoviesParams: t.Object({ keywordId: t.Number({ example: 207317 }) }),
  getDiscoverKeywordByKeywordIdMoviesQuery: t.Object({
    page: t.Optional(t.Number({ example: 1, default: 1 })),
    language: t.Optional(t.String({ example: 'en' })),
  }),
  getDiscoverKeywordByKeywordIdMoviesResponse200: t.Object({
    page: t.Optional(t.Number({ example: 1 })),
    totalPages: t.Optional(t.Number({ example: 20 })),
    totalResults: t.Optional(t.Number({ example: 200 })),
    results: t.Optional(t.Array(MovieResultSchema)),
  }),
  getDiscoverGenresliderMovieQuery: t.Object({ language: t.Optional(t.String({ example: 'en' })) }),
  getDiscoverGenresliderMovieResponse200: t.Array(
    t.Object({
      id: t.Optional(t.Number({ example: 1 })),
      backdrops: t.Optional(t.Array(t.String())),
      name: t.Optional(t.String({ example: 'Genre Name' })),
    }),
  ),
  getDiscoverGenresliderTvQuery: t.Object({ language: t.Optional(t.String({ example: 'en' })) }),
  getDiscoverGenresliderTvResponse200: t.Array(
    t.Object({
      id: t.Optional(t.Number({ example: 1 })),
      backdrops: t.Optional(t.Array(t.String())),
      name: t.Optional(t.String({ example: 'Genre Name' })),
    }),
  ),
  getDiscoverWatchlistQuery: t.Object({ page: t.Optional(t.Number({ example: 1, default: 1 })) }),
  getDiscoverWatchlistResponse200: t.Object({
    page: t.Optional(t.Number()),
    totalPages: t.Optional(t.Number()),
    totalResults: t.Optional(t.Number()),
    results: t.Optional(
      t.Array(
        t.Object({
          tmdbId: t.Optional(t.Number({ example: 1 })),
          ratingKey: t.Optional(t.String()),
          type: t.Optional(t.String()),
          title: t.Optional(t.String()),
        }),
      ),
    ),
  }),
} as const

export type DiscoverModel = {
  [k in keyof typeof DiscoverModel]: UnwrapSchema<(typeof DiscoverModel)[k]>
}
