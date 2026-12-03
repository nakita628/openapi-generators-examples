import { Elysia } from 'elysia'
import { AttributeAddJsonModel } from './model'

export const attributeAddJson = new Elysia().post('/attribute.add.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: AttributeAddJsonModel.AttributeAddQuery,
  response: { 200: AttributeAddJsonModel.AttributeAddResponse200 },
  detail: {
    tags: ['attribute'],
    description: 'Add new attribute',
    operationId: 'AttributeAdd',
    security: [{ api_key: [], store_key: [] }],
  },
})
