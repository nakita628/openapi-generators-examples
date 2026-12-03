import { Elysia } from 'elysia'
import { AttributeAssignGroupJsonModel } from './model'

export const attributeAssignGroupJson = new Elysia().post(
  '/attribute.assign.group.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: AttributeAssignGroupJsonModel.AttributeAssignGroupQuery,
    response: { 200: AttributeAssignGroupJsonModel.AttributeAssignGroupResponse200 },
    detail: {
      tags: ['attribute'],
      description: 'Assign attribute to the group',
      operationId: 'AttributeAssignGroup',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
