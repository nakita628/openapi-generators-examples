import { Elysia } from 'elysia'
import { TeamSchema } from '../../components/schemas'
import { TeamsModel } from './model'

export const teams = new Elysia()
  .model({ Team: TeamSchema })
  .get('/:format/Teams', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.TeamsParams,
    response: { 200: TeamsModel.TeamsResponse200 },
    detail: { tags: [], summary: 'Teams', description: 'Teams', operationId: 'Teams' },
  })
