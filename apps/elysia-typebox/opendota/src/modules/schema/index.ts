import { Elysia, t } from 'elysia'
import { SchemaModel } from './model'

export const schema = new Elysia().get('/schema', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['schema'],
    summary: 'GET /schema',
    description: 'Get database schema',
    operationId: 'get_schema',
  },
})
