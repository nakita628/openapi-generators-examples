import { Elysia } from 'elysia'
import { ItemSchema } from '../../components/schemas'
import { ItemsModel } from './model'

export const items = new Elysia()
  .model({ Item: ItemSchema })
  .get('/:format/Items', ({ params }) => { throw new Error('Not implemented') }, {
    params: ItemsModel.ItemsParams,
    response: { 200: ItemsModel.ItemsResponse200 },
    detail: {
      tags: [],
      summary: 'Items',
      description: 'Competitions (Leagues)',
      operationId: 'Items',
    },
  })
