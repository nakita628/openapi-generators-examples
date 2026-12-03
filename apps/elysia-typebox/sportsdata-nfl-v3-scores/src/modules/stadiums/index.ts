import { Elysia } from 'elysia'
import { StadiumSchema } from '../../components/schemas'
import { StadiumsModel } from './model'

export const stadiums = new Elysia()
  .model({ Stadium: StadiumSchema })
  .get('/:format/Stadiums', ({ params }) => { throw new Error('Not implemented') }, {
    params: StadiumsModel.StadiumsParams,
    response: { 200: StadiumsModel.StadiumsResponse200 },
    detail: {
      tags: [],
      summary: 'Stadiums',
      description: 'This method returns all stadiums.',
      operationId: 'Stadiums',
    },
  })
