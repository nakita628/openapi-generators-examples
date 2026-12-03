import { Elysia } from 'elysia'
import { StandingSchema } from '../../components/schemas'
import { StandingsModel } from './model'

export const standings = new Elysia()
  .model({ Standing: StandingSchema })
  .get('/:format/Standings/:roundid', ({ params }) => { throw new Error('Not implemented') }, {
    params: StandingsModel.StandingsParams,
    response: { 200: StandingsModel.StandingsResponse200 },
    detail: { tags: [], summary: 'Standings', description: 'Standings', operationId: 'Standings' },
  })
