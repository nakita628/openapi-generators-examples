import { Elysia } from 'elysia'
import { ChampionSchema } from '../../components/schemas'
import { ChampionsModel } from './model'

export const champions = new Elysia()
  .model({ Champion: ChampionSchema })
  .get('/:format/Champions', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChampionsModel.ChampionsParams,
    response: { 200: ChampionsModel.ChampionsResponse200 },
    detail: {
      tags: [],
      summary: 'Champions',
      description: 'Areas (Countries)',
      operationId: 'Champions',
    },
  })
