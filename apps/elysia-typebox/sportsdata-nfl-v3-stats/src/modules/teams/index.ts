import { Elysia } from 'elysia'
import { StadiumSchema, TeamSchema } from '../../components/schemas'
import { TeamsModel } from './model'

export const teams = new Elysia()
  .model({ Stadium: StadiumSchema, Team: TeamSchema })
  .get('/:format/Teams', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.TeamsActiveParams,
    response: { 200: TeamsModel.TeamsActiveResponse200 },
    detail: {
      tags: [],
      summary: 'Teams (Active)',
      description: 'Gets all active teams.',
      operationId: 'TeamsActive',
    },
  })
  .get('/:format/Teams/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: TeamsModel.TeamsBySeasonParams,
    response: { 200: TeamsModel.TeamsBySeasonResponse200 },
    detail: {
      tags: [],
      summary: 'Teams by Season',
      description: 'List of teams playing in a specified season.',
      operationId: 'TeamsBySeason',
    },
  })
