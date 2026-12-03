import { Elysia } from 'elysia'
import {
  CompanySchema,
  KeywordSchema,
  MediaInfoSchema,
  MediaRequestSchema,
  MovieResultSchema,
  PersonResultSchema,
  TvResultSchema,
  UserSchema,
} from '../../components/schemas'
import { SearchModel } from './model'

export const search = new Elysia()
  .model({
    Company: CompanySchema,
    Keyword: KeywordSchema,
    MediaInfo: MediaInfoSchema,
    MediaRequest: MediaRequestSchema,
    MovieResult: MovieResultSchema,
    PersonResult: PersonResultSchema,
    TvResult: TvResultSchema,
    User: UserSchema,
  })
  .get('/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchQuery,
    response: { 200: SearchModel.getSearchResponse200 },
    detail: {
      tags: ['search'],
      summary: 'Search for movies, TV shows, or people',
      description: 'Returns a list of movies, TV shows, or people a JSON object.',
      operationId: 'getSearch',
    },
  })
  .get('/search/keyword', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchKeywordQuery,
    response: { 200: SearchModel.getSearchKeywordResponse200 },
    detail: {
      tags: ['search'],
      summary: 'Search for keywords',
      description: 'Returns a list of TMDB keywords matching the search query',
      operationId: 'getSearchKeyword',
    },
  })
  .get('/search/company', ({ query }) => { throw new Error('Not implemented') }, {
    query: SearchModel.getSearchCompanyQuery,
    response: { 200: SearchModel.getSearchCompanyResponse200 },
    detail: {
      tags: ['search'],
      summary: 'Search for companies',
      description:
        'Returns a list of TMDB companies matching the search query. (Will not return origin country)',
      operationId: 'getSearchCompany',
    },
  })
