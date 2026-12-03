import { Elysia } from 'elysia'
import {
  DfsSlateSchema,
  DfsSlateGameSchema,
  DfsSlatePlayerSchema,
  ScheduleSchema,
  StadiumSchema,
} from '../../components/schemas'
import { DfsslatesbyweekModel } from './model'

export const dfsslatesbyweek = new Elysia()
  .model({
    DfsSlate: DfsSlateSchema,
    DfsSlateGame: DfsSlateGameSchema,
    DfsSlatePlayer: DfsSlatePlayerSchema,
    Schedule: ScheduleSchema,
    Stadium: StadiumSchema,
  })
  .get('/:format/DfsSlatesByWeek/:season/:week', ({ params }) => { throw new Error('Not implemented') }, {
    params: DfsslatesbyweekModel.DfsSlatesByWeekParams,
    response: { 200: DfsslatesbyweekModel.DfsSlatesByWeekResponse200 },
    detail: { tags: [], summary: 'DFS Slates by Week', operationId: 'DfsSlatesByWeek' },
  })
