import { Elysia } from 'elysia'
import {
  GenreSchema,
  MediaInfoSchema,
  MediaRequestSchema,
  MovieResultSchema,
  NetworkSchema,
  PersonResultSchema,
  ProductionCompanySchema,
  SpokenLanguageSchema,
  TvResultSchema,
  UserSchema,
} from '../../components/schemas'
import { DiscoverModel } from './model'

export const discover = new Elysia()
  .model({
    Genre: GenreSchema,
    MediaInfo: MediaInfoSchema,
    MediaRequest: MediaRequestSchema,
    MovieResult: MovieResultSchema,
    Network: NetworkSchema,
    PersonResult: PersonResultSchema,
    ProductionCompany: ProductionCompanySchema,
    SpokenLanguage: SpokenLanguageSchema,
    TvResult: TvResultSchema,
    User: UserSchema,
  })
  .get('/discover/movies', ({ query }) => { throw new Error('Not implemented') }, {
    query: DiscoverModel.getDiscoverMoviesQuery,
    response: { 200: DiscoverModel.getDiscoverMoviesResponse200 },
    detail: {
      tags: ['search'],
      summary: 'Discover movies',
      description: 'Returns a list of movies in a JSON object.',
      operationId: 'getDiscoverMovies',
    },
  })
  .get('/discover/movies/genre/:genreId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DiscoverModel.getDiscoverMoviesGenreByGenreIdParams,
    query: DiscoverModel.getDiscoverMoviesGenreByGenreIdQuery,
    response: { 200: DiscoverModel.getDiscoverMoviesGenreByGenreIdResponse200 },
    detail: {
      tags: ['search'],
      summary: 'Discover movies by genre',
      description: 'Returns a list of movies based on the provided genre ID in a JSON object.',
      operationId: 'getDiscoverMoviesGenreByGenreId',
    },
  })
  .get('/discover/movies/language/:language', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DiscoverModel.getDiscoverMoviesLanguageByLanguageParams,
    query: DiscoverModel.getDiscoverMoviesLanguageByLanguageQuery,
    response: { 200: DiscoverModel.getDiscoverMoviesLanguageByLanguageResponse200 },
    detail: {
      tags: ['search'],
      summary: 'Discover movies by original language',
      description:
        'Returns a list of movies based on the provided ISO 639-1 language code in a JSON object.',
      operationId: 'getDiscoverMoviesLanguageByLanguage',
    },
  })
  .get('/discover/movies/studio/:studioId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DiscoverModel.getDiscoverMoviesStudioByStudioIdParams,
    query: DiscoverModel.getDiscoverMoviesStudioByStudioIdQuery,
    response: { 200: DiscoverModel.getDiscoverMoviesStudioByStudioIdResponse200 },
    detail: {
      tags: ['search'],
      summary: 'Discover movies by studio',
      description: 'Returns a list of movies based on the provided studio ID in a JSON object.',
      operationId: 'getDiscoverMoviesStudioByStudioId',
    },
  })
  .get('/discover/movies/upcoming', ({ query }) => { throw new Error('Not implemented') }, {
    query: DiscoverModel.getDiscoverMoviesUpcomingQuery,
    response: { 200: DiscoverModel.getDiscoverMoviesUpcomingResponse200 },
    detail: {
      tags: ['search'],
      summary: 'Upcoming movies',
      description: 'Returns a list of movies in a JSON object.',
      operationId: 'getDiscoverMoviesUpcoming',
    },
  })
  .get('/discover/tv', ({ query }) => { throw new Error('Not implemented') }, {
    query: DiscoverModel.getDiscoverTvQuery,
    response: { 200: DiscoverModel.getDiscoverTvResponse200 },
    detail: {
      tags: ['search'],
      summary: 'Discover TV shows',
      description: 'Returns a list of TV shows in a JSON object.',
      operationId: 'getDiscoverTv',
    },
  })
  .get('/discover/tv/language/:language', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DiscoverModel.getDiscoverTvLanguageByLanguageParams,
    query: DiscoverModel.getDiscoverTvLanguageByLanguageQuery,
    response: { 200: DiscoverModel.getDiscoverTvLanguageByLanguageResponse200 },
    detail: {
      tags: ['search'],
      summary: 'Discover TV shows by original language',
      description:
        'Returns a list of TV shows based on the provided ISO 639-1 language code in a JSON object.',
      operationId: 'getDiscoverTvLanguageByLanguage',
    },
  })
  .get('/discover/tv/genre/:genreId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DiscoverModel.getDiscoverTvGenreByGenreIdParams,
    query: DiscoverModel.getDiscoverTvGenreByGenreIdQuery,
    response: { 200: DiscoverModel.getDiscoverTvGenreByGenreIdResponse200 },
    detail: {
      tags: ['search'],
      summary: 'Discover TV shows by genre',
      description: 'Returns a list of TV shows based on the provided genre ID in a JSON object.',
      operationId: 'getDiscoverTvGenreByGenreId',
    },
  })
  .get('/discover/tv/network/:networkId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DiscoverModel.getDiscoverTvNetworkByNetworkIdParams,
    query: DiscoverModel.getDiscoverTvNetworkByNetworkIdQuery,
    response: { 200: DiscoverModel.getDiscoverTvNetworkByNetworkIdResponse200 },
    detail: {
      tags: ['search'],
      summary: 'Discover TV shows by network',
      description: 'Returns a list of TV shows based on the provided network ID in a JSON object.',
      operationId: 'getDiscoverTvNetworkByNetworkId',
    },
  })
  .get('/discover/tv/upcoming', ({ query }) => { throw new Error('Not implemented') }, {
    query: DiscoverModel.getDiscoverTvUpcomingQuery,
    response: { 200: DiscoverModel.getDiscoverTvUpcomingResponse200 },
    detail: {
      tags: ['search'],
      summary: 'Discover Upcoming TV shows',
      description: 'Returns a list of upcoming TV shows in a JSON object.',
      operationId: 'getDiscoverTvUpcoming',
    },
  })
  .get('/discover/trending', ({ query }) => { throw new Error('Not implemented') }, {
    query: DiscoverModel.getDiscoverTrendingQuery,
    response: { 200: DiscoverModel.getDiscoverTrendingResponse200 },
    detail: {
      tags: ['search'],
      summary: 'Trending movies and TV',
      description: 'Returns a list of movies and TV shows in a JSON object.',
      operationId: 'getDiscoverTrending',
    },
  })
  .get('/discover/keyword/:keywordId/movies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DiscoverModel.getDiscoverKeywordByKeywordIdMoviesParams,
    query: DiscoverModel.getDiscoverKeywordByKeywordIdMoviesQuery,
    response: { 200: DiscoverModel.getDiscoverKeywordByKeywordIdMoviesResponse200 },
    detail: {
      tags: ['search'],
      summary: 'Get movies from keyword',
      description: 'Returns list of movies based on the provided keyword ID a JSON object.',
      operationId: 'getDiscoverKeywordByKeywordIdMovies',
    },
  })
  .get('/discover/genreslider/movie', ({ query }) => { throw new Error('Not implemented') }, {
    query: DiscoverModel.getDiscoverGenresliderMovieQuery,
    response: { 200: DiscoverModel.getDiscoverGenresliderMovieResponse200 },
    detail: {
      tags: ['search'],
      summary: 'Get genre slider data for movies',
      description: 'Returns a list of genres with backdrops attached',
      operationId: 'getDiscoverGenresliderMovie',
    },
  })
  .get('/discover/genreslider/tv', ({ query }) => { throw new Error('Not implemented') }, {
    query: DiscoverModel.getDiscoverGenresliderTvQuery,
    response: { 200: DiscoverModel.getDiscoverGenresliderTvResponse200 },
    detail: {
      tags: ['search'],
      summary: 'Get genre slider data for TV series',
      description: 'Returns a list of genres with backdrops attached',
      operationId: 'getDiscoverGenresliderTv',
    },
  })
  .get('/discover/watchlist', ({ query }) => { throw new Error('Not implemented') }, {
    query: DiscoverModel.getDiscoverWatchlistQuery,
    response: { 200: DiscoverModel.getDiscoverWatchlistResponse200 },
    detail: {
      tags: ['search'],
      summary: 'Get the Plex watchlist.',
      operationId: 'getDiscoverWatchlist',
    },
  })
