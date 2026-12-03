import { Elysia } from 'elysia'
import { TeamGameSchema } from '../../components/schemas'
import { TeamgamestatsbyseasonModel } from './model'

export const teamgamestatsbyseason = new Elysia()
  .model({ TeamGame: TeamGameSchema })
  .get('/:format/TeamGameStatsBySeason/:season/:teamid/:numberofgames', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamgamestatsbyseasonModel.TeamGameLogsBySeasonParams,
    response: { 200: TeamgamestatsbyseasonModel.TeamGameLogsBySeasonResponse200 },
    detail: {
      tags: [],
      summary: 'Team Game Logs By Season',
      description: 'Game by game log of total team statistics.',
      operationId: 'TeamGameLogsBySeason',
    },
  })
