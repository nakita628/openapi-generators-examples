import { Elysia } from 'elysia'
import { TeamGameSchema } from '../../components/schemas'
import { TeamgamestatsModel } from './model'

export const teamgamestats = new Elysia()
  .model({ TeamGame: TeamGameSchema })
  .get('/:format/TeamGameStats/:season/:week', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamgamestatsModel.TeamGameStatsParams,
    response: { 200: TeamgamestatsModel.TeamGameStatsResponse200 },
    detail: { tags: [], summary: 'Team Game Stats', operationId: 'TeamGameStats' },
  })
