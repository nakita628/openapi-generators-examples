import { Elysia } from 'elysia'
import { AttributeTypeListJsonModel } from './model'

export const attributeTypeListJson = new Elysia().get('/attribute.type.list.json', () => { throw new Error('Not implemented') }, {
  response: { 200: AttributeTypeListJsonModel.AttributeTypeListResponse200 },
  detail: {
    tags: ['attribute'],
    description: 'Get list of supported attributes types',
    operationId: 'AttributeTypeList',
    security: [{ api_key: [], store_key: [] }],
  },
})
