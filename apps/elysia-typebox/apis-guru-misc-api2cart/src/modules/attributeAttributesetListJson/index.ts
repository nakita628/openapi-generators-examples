import { Elysia } from 'elysia'
import { StoreAttributeGroupSchema } from '../../components/schemas'
import { AttributeAttributesetListJsonModel } from './model'

export const attributeAttributesetListJson = new Elysia()
  .model({ StoreAttributeGroup: StoreAttributeGroupSchema })
  .get('/attribute.attributeset.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: AttributeAttributesetListJsonModel.AttributeAttributesetListQuery,
    response: { 200: AttributeAttributesetListJsonModel.AttributeAttributesetListResponse200 },
    detail: {
      tags: ['attribute'],
      description: 'Get attribute_set list',
      operationId: 'AttributeAttributesetList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
