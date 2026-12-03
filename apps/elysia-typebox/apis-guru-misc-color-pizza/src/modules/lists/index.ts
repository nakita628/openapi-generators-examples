import { Elysia } from 'elysia'
import { ErrorSchema, ListDescriptionSchema } from '../../components/schemas'
import { ListsModel } from './model'

export const lists = new Elysia()
  .model({ Error: ErrorSchema, ListDescription: ListDescriptionSchema })
  .get('/lists', () => { throw new Error('Not implemented') }, {
    response: { 200: ListsModel.getListsResponse200, 404: 'Error' },
    detail: {
      tags: [],
      summary: 'Get all colors of the default color name list',
      operationId: 'getLists',
    },
  })
