import { Elysia } from 'elysia'
import { DataSetListSchema } from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({ DataSetList: DataSetListSchema })
  .get('/', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DataSetList' },
    detail: {
      tags: ['metadata'],
      summary: 'List available data sets',
      operationId: 'list-data-sets',
    },
  })
