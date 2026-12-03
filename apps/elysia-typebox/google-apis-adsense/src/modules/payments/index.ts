import { Elysia } from 'elysia'
import { PaymentSchema, PaymentsSchema } from '../../components/schemas'
import { PaymentsModel } from './model'

export const payments = new Elysia()
  .model({ Payment: PaymentSchema, Payments: PaymentsSchema })
  .get('/payments', ({ query }) => { throw new Error('Not implemented') }, {
    query: PaymentsModel.adsensePaymentsListQuery,
    response: { 200: 'Payments' },
    detail: {
      tags: ['payments'],
      description: 'List the payments for this AdSense account.',
      operationId: 'adsense.payments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
