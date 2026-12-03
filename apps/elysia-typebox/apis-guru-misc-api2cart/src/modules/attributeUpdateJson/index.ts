import { Elysia } from 'elysia'
import { AttributeUpdateJsonModel } from './model'

export const attributeUpdateJson = new Elysia().post('/attribute.update.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: AttributeUpdateJsonModel.AttributeUpdateQuery,
  response: { 200: AttributeUpdateJsonModel.AttributeUpdateResponse200 },
  detail: {
    tags: ['attribute'],
    description: 'Update attribute data',
    operationId: 'AttributeUpdate',
    security: [{ api_key: [], store_key: [] }],
  },
})
