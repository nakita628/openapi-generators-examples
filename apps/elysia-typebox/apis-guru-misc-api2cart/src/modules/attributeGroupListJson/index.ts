import { Elysia } from 'elysia'
import { StoreAttributeGroupSchema } from '../../components/schemas'
import { AttributeGroupListJsonModel } from './model'

export const attributeGroupListJson = new Elysia()
  .model({ StoreAttributeGroup: StoreAttributeGroupSchema })
  .get('/attribute.group.list.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: AttributeGroupListJsonModel.AttributeGroupListQuery,
    response: { 200: AttributeGroupListJsonModel.AttributeGroupListResponse200 },
    detail: {
      tags: ['attribute'],
      description: 'Get attribute group list',
      operationId: 'AttributeGroupList',
      security: [{ api_key: [], store_key: [] }],
    },
  })
