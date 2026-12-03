import { Elysia } from 'elysia'
import { ColorSchema, ErrorSchema } from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({ Color: ColorSchema, Error: ErrorSchema })
  .get('/', ({ query }) => { throw new Error('Not implemented') }, {
    query: RootModel.getQuery,
    response: { 200: RootModel.getResponse200, 404: 'Error' },
    detail: {
      tags: [],
      summary: 'Get all colors of the default color name list',
      operationId: 'get',
    },
  })
