import { Elysia } from 'elysia'
import { AccountCartListJsonModel } from './model'

export const accountCartListJson = new Elysia().get('/account.cart.list.json', ({ query }) => { throw new Error('Not implemented') }, {
  query: AccountCartListJsonModel.AccountCartListQuery,
  response: { 200: AccountCartListJsonModel.AccountCartListResponse200 },
  detail: {
    tags: ['account'],
    description: 'Get list of carts.',
    operationId: 'AccountCartList',
    security: [{ api_key: [] }],
  },
})
