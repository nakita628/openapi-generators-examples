import { Elysia } from 'elysia'
import { StadiumSchema, TeamSchema } from '../../components/schemas'
import { AllteamsModel } from './model'

export const allteams = new Elysia()
  .model({ Stadium: StadiumSchema, Team: TeamSchema })
  .get('/:format/AllTeams', ({ params }) => { throw new Error('Not implemented') }, {
    params: AllteamsModel.TeamsAllParams,
    response: { 200: AllteamsModel.TeamsAllResponse200 },
    detail: {
      tags: [],
      summary: 'Teams (All)',
      description: 'Gets all teams, including pro bowl teams.',
      operationId: 'TeamsAll',
    },
  })
