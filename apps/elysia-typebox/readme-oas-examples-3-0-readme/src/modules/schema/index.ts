import { Elysia } from 'elysia'
import { SchemaModel } from './model'

export const schema = new Elysia().get('/schema', () => { throw new Error('Not implemented') }, {
  response: { 200: SchemaModel.getAPISchemaResponse200 },
  detail: {
    tags: ['API Specification'],
    summary: 'Get our OpenAPI Definition',
    description: 'Returns a copy of our OpenAPI Definition.',
    operationId: 'getAPISchema',
  },
})
