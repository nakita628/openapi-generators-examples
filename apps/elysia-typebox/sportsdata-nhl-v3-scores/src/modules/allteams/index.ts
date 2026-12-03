import { Elysia } from 'elysia'
import { TeamSchema } from '../../components/schemas'
import { AllteamsModel } from './model'

export const allteams = new Elysia()
  .model({ Team: TeamSchema })
  .get('/:format/AllTeams', ({ params }) => { throw new Error('Not implemented') }, {
    params: AllteamsModel.TeamsAllParams,
    response: { 200: AllteamsModel.TeamsAllResponse200 },
    detail: { tags: [], summary: 'Teams (All)', operationId: 'TeamsAll' },
  })
