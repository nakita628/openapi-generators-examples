import { Elysia } from 'elysia'
import { AccountSchema, ErrorSchema } from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({ Account: AccountSchema, Error: ErrorSchema })
  .get('/account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Account', 403: 'Error' },
    detail: {
      tags: ['Account'],
      summary: 'Information about your account calls quota',
      description: 'Always returns JSON',
      operationId: 'account',
    },
  })
