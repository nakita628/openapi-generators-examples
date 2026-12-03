import { Elysia, t } from 'elysia'
import { NumbersModel } from './model'

export const numbers = new Elysia()
  .get('/numbers', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Numbers'],
      summary: 'Get all Dedicated Numbers',
      operationId: 'Get all Dedicated Numbers',
    },
  })
  .post('/numbers/buy/:dedicated_number', ({ params }) => { throw new Error('Not implemented') }, {
    params: NumbersModel.BuyDedicatedNumberParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Numbers'],
      summary: 'Buy dedicated number',
      operationId: 'Buy dedicated number',
    },
  })
