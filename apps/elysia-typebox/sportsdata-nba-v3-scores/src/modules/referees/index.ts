import { Elysia } from 'elysia'
import { RefereeSchema } from '../../components/schemas'
import { RefereesModel } from './model'

export const referees = new Elysia()
  .model({ Referee: RefereeSchema })
  .get('/:format/Referees', ({ params }) => { throw new Error('Not implemented') }, {
    params: RefereesModel.RefereesParams,
    response: { 200: RefereesModel.RefereesResponse200 },
    detail: {
      tags: [],
      summary: 'Referees',
      description: 'Returns the full list of NBA Referees.',
      operationId: 'Referees',
    },
  })
