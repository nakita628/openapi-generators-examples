import { Elysia, t } from 'elysia'
import { RecordsModel } from './model'

export const records = new Elysia().get('/records/:field', ({ params }) => { throw new Error('Not implemented') }, {
  params: RecordsModel.get_records_by_fieldParams,
  response: { 200: t.Void() },
  detail: {
    tags: ['records'],
    summary: 'GET /records/{field}',
    description: 'Get top performances in a stat',
    operationId: 'get_records_by_field',
  },
})
