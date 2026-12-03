import { Elysia } from 'elysia'
import {
  CastSchema,
  CrewSchema,
  ExternalIdsSchema,
  GenreSchema,
  MediaInfoSchema,
  MediaRequestSchema,
  MovieDetailsSchema,
  MovieResultSchema,
  ProductionCompanySchema,
  RelatedVideoSchema,
  SpokenLanguageSchema,
  UserSchema,
  WatchProviderDetailsSchema,
  WatchProvidersSchema,
} from '../../components/schemas'
import { MovieModel } from './model'

export const movie = new Elysia()
  .model({
    Cast: CastSchema,
    Crew: CrewSchema,
    ExternalIds: ExternalIdsSchema,
    Genre: GenreSchema,
    MediaInfo: MediaInfoSchema,
    MediaRequest: MediaRequestSchema,
    MovieDetails: MovieDetailsSchema,
    MovieResult: MovieResultSchema,
    ProductionCompany: ProductionCompanySchema,
    RelatedVideo: RelatedVideoSchema,
    SpokenLanguage: SpokenLanguageSchema,
    User: UserSchema,
    WatchProviderDetails: WatchProviderDetailsSchema,
    WatchProviders: WatchProvidersSchema,
  })
  .get('/movie/:movieId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MovieModel.getMovieByMovieIdParams,
    query: MovieModel.getMovieByMovieIdQuery,
    response: { 200: 'MovieDetails' },
    detail: {
      tags: ['movies'],
      summary: 'Get movie details',
      description: 'Returns full movie details in a JSON object.',
      operationId: 'getMovieByMovieId',
    },
  })
  .get('/movie/:movieId/recommendations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MovieModel.getMovieByMovieIdRecommendationsParams,
    query: MovieModel.getMovieByMovieIdRecommendationsQuery,
    response: { 200: MovieModel.getMovieByMovieIdRecommendationsResponse200 },
    detail: {
      tags: ['movies'],
      summary: 'Get recommended movies',
      description:
        'Returns list of recommended movies based on provided movie ID in a JSON object.',
      operationId: 'getMovieByMovieIdRecommendations',
    },
  })
  .get('/movie/:movieId/similar', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MovieModel.getMovieByMovieIdSimilarParams,
    query: MovieModel.getMovieByMovieIdSimilarQuery,
    response: { 200: MovieModel.getMovieByMovieIdSimilarResponse200 },
    detail: {
      tags: ['movies'],
      summary: 'Get similar movies',
      description: 'Returns list of similar movies based on the provided movieId in a JSON object.',
      operationId: 'getMovieByMovieIdSimilar',
    },
  })
  .get('/movie/:movieId/ratings', ({ params }) => { throw new Error('Not implemented') }, {
    params: MovieModel.getMovieByMovieIdRatingsParams,
    response: { 200: MovieModel.getMovieByMovieIdRatingsResponse200 },
    detail: {
      tags: ['movies'],
      summary: 'Get movie ratings',
      description: 'Returns ratings based on the provided movieId in a JSON object.',
      operationId: 'getMovieByMovieIdRatings',
    },
  })
  .get('/movie/:movieId/ratingscombined', ({ params }) => { throw new Error('Not implemented') }, {
    params: MovieModel.getMovieByMovieIdRatingscombinedParams,
    response: { 200: MovieModel.getMovieByMovieIdRatingscombinedResponse200 },
    detail: {
      tags: ['movies'],
      summary: 'Get RT and IMDB movie ratings combined',
      description:
        'Returns ratings from RottenTomatoes and IMDB based on the provided movieId in a JSON object.',
      operationId: 'getMovieByMovieIdRatingscombined',
    },
  })
