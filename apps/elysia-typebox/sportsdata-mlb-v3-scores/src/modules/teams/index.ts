import { Elysia } from 'elysia'
import { TeamSchema } from '../../components/schemas'
import { TeamsModel } from './model'

export const teams = new Elysia()
  .model({ Team: TeamSchema })
  .get('/:format/teams', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.TeamsActiveParams,
    response: { 200: TeamsModel.TeamsActiveResponse200 },
    detail: { tags: [], summary: 'Teams (Active)', operationId: 'TeamsActive' },
  })
