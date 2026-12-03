import { Elysia } from 'elysia'
import { AttributeUnassignSetJsonModel } from './model'

export const attributeUnassignSetJson = new Elysia().post(
  '/attribute.unassign.set.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: AttributeUnassignSetJsonModel.AttributeUnassignSetQuery,
    response: { 200: AttributeUnassignSetJsonModel.AttributeUnassignSetResponse200 },
    detail: {
      tags: ['attribute'],
      description: 'Unassign attribute from attribute set',
      operationId: 'AttributeUnassignSet',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
