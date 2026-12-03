import { Elysia } from 'elysia'
import { AttributeDeleteJsonModel } from './model'

export const attributeDeleteJson = new Elysia().delete(
  '/attribute.delete.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: AttributeDeleteJsonModel.AttributeDeleteQuery,
    response: { 200: AttributeDeleteJsonModel.AttributeDeleteResponse200 },
    detail: {
      tags: ['attribute'],
      description: 'Delete attribute from store',
      operationId: 'AttributeDelete',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
