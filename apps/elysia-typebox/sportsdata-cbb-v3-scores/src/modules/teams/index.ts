import { Elysia } from 'elysia'
import { StadiumSchema, TeamSchema } from '../../components/schemas'
import { TeamsModel } from './model'

export const teams = new Elysia()
  .model({ Stadium: StadiumSchema, Team: TeamSchema })
  .get('/:format/teams', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.TeamsParams,
    response: { 200: TeamsModel.TeamsResponse200 },
    detail: { tags: [], summary: 'Teams', operationId: 'Teams' },
  })
