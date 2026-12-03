import { Elysia } from 'elysia'
import { AttributeAssignSetJsonModel } from './model'

export const attributeAssignSetJson = new Elysia().post(
  '/attribute.assign.set.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: AttributeAssignSetJsonModel.AttributeAssignSetQuery,
    response: { 200: AttributeAssignSetJsonModel.AttributeAssignSetResponse200 },
    detail: {
      tags: ['attribute'],
      description: 'Assign attribute to the attribute set',
      operationId: 'AttributeAssignSet',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
