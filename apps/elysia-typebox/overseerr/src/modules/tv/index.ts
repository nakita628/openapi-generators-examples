import { Elysia } from 'elysia'
import {
  CastSchema,
  CrewSchema,
  EpisodeSchema,
  ExternalIdsSchema,
  GenreSchema,
  KeywordSchema,
  MediaInfoSchema,
  MediaRequestSchema,
  ProductionCompanySchema,
  SeasonSchema,
  SpokenLanguageSchema,
  TvDetailsSchema,
  TvResultSchema,
  UserSchema,
  WatchProviderDetailsSchema,
  WatchProvidersSchema,
} from '../../components/schemas'
import { TvModel } from './model'

export const tv = new Elysia()
  .model({
    Cast: CastSchema,
    Crew: CrewSchema,
    Episode: EpisodeSchema,
    ExternalIds: ExternalIdsSchema,
    Genre: GenreSchema,
    Keyword: KeywordSchema,
    MediaInfo: MediaInfoSchema,
    MediaRequest: MediaRequestSchema,
    ProductionCompany: ProductionCompanySchema,
    Season: SeasonSchema,
    SpokenLanguage: SpokenLanguageSchema,
    TvDetails: TvDetailsSchema,
    TvResult: TvResultSchema,
    User: UserSchema,
    WatchProviderDetails: WatchProviderDetailsSchema,
    WatchProviders: WatchProvidersSchema,
  })
  .get('/tv/:tvId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TvModel.getTvByTvIdParams,
    query: TvModel.getTvByTvIdQuery,
    response: { 200: 'TvDetails' },
    detail: {
      tags: ['tv'],
      summary: 'Get TV details',
      description: 'Returns full TV details in a JSON object.',
      operationId: 'getTvByTvId',
    },
  })
  .get('/tv/:tvId/season/:seasonId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TvModel.getTvByTvIdSeasonBySeasonIdParams,
    query: TvModel.getTvByTvIdSeasonBySeasonIdQuery,
    response: { 200: 'Season' },
    detail: {
      tags: ['tv'],
      summary: 'Get season details and episode list',
      description: 'Returns season details with a list of episodes in a JSON object.',
      operationId: 'getTvByTvIdSeasonBySeasonId',
    },
  })
  .get('/tv/:tvId/recommendations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TvModel.getTvByTvIdRecommendationsParams,
    query: TvModel.getTvByTvIdRecommendationsQuery,
    response: { 200: TvModel.getTvByTvIdRecommendationsResponse200 },
    detail: {
      tags: ['tv'],
      summary: 'Get recommended TV series',
      description:
        'Returns list of recommended TV series based on the provided tvId in a JSON object.',
      operationId: 'getTvByTvIdRecommendations',
    },
  })
  .get('/tv/:tvId/similar', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TvModel.getTvByTvIdSimilarParams,
    query: TvModel.getTvByTvIdSimilarQuery,
    response: { 200: TvModel.getTvByTvIdSimilarResponse200 },
    detail: {
      tags: ['tv'],
      summary: 'Get similar TV series',
      description: 'Returns list of similar TV series based on the provided tvId in a JSON object.',
      operationId: 'getTvByTvIdSimilar',
    },
  })
  .get('/tv/:tvId/ratings', ({ params }) => { throw new Error('Not implemented') }, {
    params: TvModel.getTvByTvIdRatingsParams,
    response: { 200: TvModel.getTvByTvIdRatingsResponse200 },
    detail: {
      tags: ['tv'],
      summary: 'Get TV ratings',
      description: 'Returns ratings based on provided tvId in a JSON object.',
      operationId: 'getTvByTvIdRatings',
    },
  })
