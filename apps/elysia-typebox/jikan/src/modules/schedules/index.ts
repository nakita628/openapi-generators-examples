import { Elysia, t } from 'elysia'
import {
  AnimeSchema,
  AnimeImagesSchema,
  AnimeTypesSchema,
  BroadcastSchema,
  DaterangeSchema,
  MalUrlSchema,
  PaginationPlusSchema,
  SchedulesSchema,
  TitleSchema,
  TrailerBaseSchema,
} from '../../components/schemas'
import { SchedulesModel } from './model'

export const schedules = new Elysia()
  .model({
    Anime: AnimeSchema,
    AnimeImages: AnimeImagesSchema,
    AnimeTypes: AnimeTypesSchema,
    Broadcast: BroadcastSchema,
    Daterange: DaterangeSchema,
    MalUrl: MalUrlSchema,
    PaginationPlus: PaginationPlusSchema,
    Schedules: SchedulesSchema,
    Title: TitleSchema,
    TrailerBase: TrailerBaseSchema,
  })
  .get('/schedules', ({ query }) => { throw new Error('Not implemented') }, {
    query: SchedulesModel.getSchedulesQuery,
    response: { 200: 'Schedules', 400: t.Void() },
    detail: { tags: ['schedules'], operationId: 'getSchedules' },
  })
