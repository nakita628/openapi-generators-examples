import { Elysia } from 'elysia'
import { AttributeCountJsonModel } from './model'

export const attributeCountJson = new Elysia().get('/attribute.count.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: AttributeCountJsonModel.AttributeCountQuery,
  response: { 200: AttributeCountJsonModel.AttributeCountResponse200 },
  detail: {
    tags: ['attribute'],
    description: 'Get attributes count',
    operationId: 'AttributeCount',
    security: [{ api_key: [], store_key: [] }],
  },
})
