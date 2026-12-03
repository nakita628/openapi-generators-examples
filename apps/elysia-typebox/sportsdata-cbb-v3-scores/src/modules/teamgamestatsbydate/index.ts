import { Elysia } from 'elysia'
import { TeamGameSchema } from '../../components/schemas'
import { TeamgamestatsbydateModel } from './model'

export const teamgamestatsbydate = new Elysia()
  .model({ TeamGame: TeamGameSchema })
  .get('/:format/TeamGameStatsByDate/:date', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamgamestatsbydateModel.TeamGameStatsByDateParams,
    response: { 200: TeamgamestatsbydateModel.TeamGameStatsByDateResponse200 },
    detail: { tags: [], summary: 'Team Game Stats by Date', operationId: 'TeamGameStatsByDate' },
  })
