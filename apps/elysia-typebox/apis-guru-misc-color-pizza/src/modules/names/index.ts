import { Elysia } from 'elysia'
import { ColorSchema, ErrorSchema } from '../../components/schemas'
import { NamesModel } from './model'

export const names = new Elysia()
  .model({ Color: ColorSchema, Error: ErrorSchema })
  .get('/names', ({ query }) => { throw new Error('Not implemented') }, {
    query: NamesModel.getNamesQuery,
    response: { 200: NamesModel.getNamesResponse200, 404: 'Error' },
    detail: {
      tags: [],
      summary: 'Get all colors of the default color name list',
      operationId: 'getNames',
    },
  })
