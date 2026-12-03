import { Elysia } from 'elysia'
import { ByeSchema } from '../../components/schemas'
import { ByesModel } from './model'

export const byes = new Elysia()
  .model({ Bye: ByeSchema })
  .get('/:format/Byes/:season', ({ params }) => { throw new Error('Not implemented') }, {
    params: ByesModel.ByeWeeksParams,
    response: { 200: ByesModel.ByeWeeksResponse200 },
    detail: {
      tags: [],
      summary: 'Bye Weeks',
      description: 'Get bye weeks for the teams during a specified NFL season. ',
      operationId: 'ByeWeeks',
    },
  })
