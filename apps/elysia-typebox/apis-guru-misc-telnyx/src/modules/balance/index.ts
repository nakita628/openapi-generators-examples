import { Elysia } from 'elysia'
import { ErrorSchema, ErrorsSchema, UserBalanceSchema } from '../../components/schemas'
import { BalanceModel } from './model'

export const balance = new Elysia()
  .model({ Error: ErrorSchema, Errors: ErrorsSchema, UserBalance: UserBalanceSchema })
  .get('/balance', () => { throw new Error('Not implemented') }, {
    response: { 200: BalanceModel.getUserBalanceResponse200, default: 'Errors' },
    detail: {
      tags: ['Billing'],
      summary: 'Retrieve user balance details',
      operationId: 'getUserBalance',
    },
  })
