import { Elysia } from 'elysia'
import { TeamGameSchema } from '../../components/schemas'
import { TeamgamestatsbyweekModel } from './model'

export const teamgamestatsbyweek = new Elysia()
  .model({ TeamGame: TeamGameSchema })
  .get('/:format/TeamGameStatsByWeek/:season/:week', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamgamestatsbyweekModel.TeamGameStatsByWeekParams,
    response: { 200: TeamgamestatsbyweekModel.TeamGameStatsByWeekResponse200 },
    detail: { tags: [], summary: 'Team Game Stats by Week', operationId: 'TeamGameStatsByWeek' },
  })
