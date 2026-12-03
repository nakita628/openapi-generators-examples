import { Elysia, t } from 'elysia'
import { AccountModel } from './model'

export const account = new Elysia()
  .get('/account', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Account'], summary: 'Get account', operationId: 'Get account' },
  })
  .put('/account', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.UpdateAccountBody,
    response: { 200: t.Void() },
    detail: { tags: ['Account'], summary: 'Update Account', operationId: 'Update Account' },
  })
  .post('/account', ({ body }) => { throw new Error('Not implemented') }, {
    body: AccountModel.CreateANewAccountBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Create a new account',
      description: "**Note:** *Authentication isn't required to create a new account.*",
      operationId: 'Create a new account',
    },
  })
  .get('/account/usage/:year/:month/:type', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountModel.AccountUsageParams,
    response: { 200: t.Void() },
    detail: { tags: ['Account'], summary: 'Account Usage', operationId: 'Account Usage' },
  })
