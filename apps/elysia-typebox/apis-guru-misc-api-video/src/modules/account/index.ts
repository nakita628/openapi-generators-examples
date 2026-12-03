import { Elysia } from 'elysia'
import { AccountSchema, NotFoundSchema } from '../../components/schemas'
import { AccountModel } from './model'

export const account = new Elysia()
  .model({ Account: AccountSchema, NotFound: NotFoundSchema })
  .get('/account', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Account', 404: 'NotFound' },
    detail: {
      tags: ['Account'],
      summary: 'Show account',
      description:
        'Deprecated. Authenticate and get a token, then you can use the bearer token here to retrieve details about your account.',
      operationId: 'GET_account',
      security: [{ bearerAuth: [] }],
    },
  })
