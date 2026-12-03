import { Elysia } from 'elysia'
import { SeasonTeamSchema, TeamSchema } from '../../components/schemas'
import { SeasonteamsModel } from './model'

export const seasonteams = new Elysia()
  .model({ SeasonTeam: SeasonTeamSchema, Team: TeamSchema })
  .get('/:format/SeasonTeams/:seasonid', ({ params }) => { throw new Error('Not implemented') }, {
    params: SeasonteamsModel.SeasonTeamsParams,
    response: { 200: SeasonteamsModel.SeasonTeamsResponse200 },
    detail: {
      tags: [],
      summary: 'Season Teams',
      description: 'Season Teams',
      operationId: 'SeasonTeams',
    },
  })
