import { Elysia } from 'elysia'
import { IblSchema } from '../../components/schemas'
import { SchemaModel } from './model'

export const schema = new Elysia()
  .model({ Ibl: IblSchema })
  .get('/schema/ibl.json', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Ibl' },
    detail: {
      tags: ['Metadata'],
      summary: 'Get schema',
      description: 'Get schema',
      operationId: 'Get_Schema_',
    },
  })
