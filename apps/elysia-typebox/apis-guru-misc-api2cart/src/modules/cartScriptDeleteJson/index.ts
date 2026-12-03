import { Elysia } from 'elysia'
import { CartScriptDeleteJsonModel } from './model'

export const cartScriptDeleteJson = new Elysia().delete(
  '/cart.script.delete.json',
  ({ query }) => { throw new Error('Not implemented') },
  {
    query: CartScriptDeleteJsonModel.CartScriptDeleteQuery,
    response: { 200: CartScriptDeleteJsonModel.CartScriptDeleteResponse200 },
    detail: {
      tags: ['cart'],
      description: 'Remove script from the storefront',
      operationId: 'CartScriptDelete',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
