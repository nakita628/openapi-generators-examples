import { Elysia } from 'elysia'
import { AccountCartAddSchema } from '../../components/schemas'
import { AccountCartAddJsonModel } from './model'

export const accountCartAddJson = new Elysia()
  .model({ AccountCartAdd: AccountCartAddSchema })
  .post('/account.cart.add.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountCartAdd',
    response: { 200: AccountCartAddJsonModel.AccountCartAddResponse200 },
    detail: {
      tags: ['account'],
      description: 'Add store to the account',
      operationId: 'AccountCartAdd',
      security: [{ api_key: [] }],
    },
  })
