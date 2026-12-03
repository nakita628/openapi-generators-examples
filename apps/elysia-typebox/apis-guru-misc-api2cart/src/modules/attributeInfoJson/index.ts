import { Elysia } from 'elysia'
import { StoreAttributeSchema } from '../../components/schemas'
import { AttributeInfoJsonModel } from './model'

export const attributeInfoJson = new Elysia()
  .model({ StoreAttribute: StoreAttributeSchema })
  .get('/attribute.info.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: AttributeInfoJsonModel.AttributeInfoQuery,
    response: { 200: AttributeInfoJsonModel.AttributeInfoResponse200 },
    detail: {
      tags: ['attribute'],
      description: 'Get attribute info',
      operationId: 'AttributeInfo',
      security: [{ api_key: [], store_key: [] }],
    },
  })
