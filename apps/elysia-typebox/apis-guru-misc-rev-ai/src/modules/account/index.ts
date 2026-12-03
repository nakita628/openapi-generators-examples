import { Elysia, t } from 'elysia'
import { AccountSchema } from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({ Account: AccountSchema })
  .get('/account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Account', 401: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Get Account',
      description: "Get the developer's account information",
      operationId: 'GetAccount',
    },
  })
