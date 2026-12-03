import { Elysia, t } from 'elysia'
import {
  AnimeSchema,
  AnimeImagesSchema,
  AnimeSearchSchema,
  AnimeTypesSchema,
  BroadcastSchema,
  DaterangeSchema,
  MalUrlSchema,
  PaginationPlusSchema,
  SeasonsSchema,
  TitleSchema,
  TrailerBaseSchema,
} from '../../components/schemas'
import { SeasonsModel } from './model'

export const seasons = new Elysia()
  .model({
    Anime: AnimeSchema,
    AnimeImages: AnimeImagesSchema,
    AnimeSearch: AnimeSearchSchema,
    AnimeTypes: AnimeTypesSchema,
    Broadcast: BroadcastSchema,
    Daterange: DaterangeSchema,
    MalUrl: MalUrlSchema,
    PaginationPlus: PaginationPlusSchema,
    Seasons: SeasonsSchema,
    Title: TitleSchema,
    TrailerBase: TrailerBaseSchema,
  })
  .get('/seasons/now', ({ query }) => { throw new Error('Not implemented') }, {
    query: SeasonsModel.getSeasonNowQuery,
    response: { 200: 'AnimeSearch', 400: t.Void() },
    detail: { tags: ['seasons'], operationId: 'getSeasonNow' },
  })
  .get('/seasons/:year/:season', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SeasonsModel.getSeasonParams,
    query: SeasonsModel.getSeasonQuery,
    response: { 200: 'AnimeSearch', 400: t.Void() },
    detail: { tags: ['seasons'], operationId: 'getSeason' },
  })
  .get('/seasons', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Seasons', 400: t.Void() },
    detail: { tags: ['seasons'], operationId: 'getSeasonsList' },
  })
  .get('/seasons/upcoming', ({ query }) => { throw new Error('Not implemented') }, {
    query: SeasonsModel.getSeasonUpcomingQuery,
    response: { 200: 'AnimeSearch', 400: t.Void() },
    detail: { tags: ['seasons'], operationId: 'getSeasonUpcoming' },
  })
