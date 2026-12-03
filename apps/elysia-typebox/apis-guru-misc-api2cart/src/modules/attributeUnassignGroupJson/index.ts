import { Elysia } from 'elysia'
import { AttributeUnassignGroupJsonModel } from './model'

export const attributeUnassignGroupJson = new Elysia().post(
  '/attribute.unassign.group.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: AttributeUnassignGroupJsonModel.AttributeUnassignGroupQuery,
    response: { 200: AttributeUnassignGroupJsonModel.AttributeUnassignGroupResponse200 },
    detail: {
      tags: ['attribute'],
      description: 'Unassign attribute from group',
      operationId: 'AttributeUnassignGroup',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
