import { Elysia, t } from 'elysia'
import { LateOrderQuerySchema } from '../../components/schemas'
import { LateOrderQueryModel } from './model'

export const lateOrderQuery = new Elysia()
  .model({ LateOrderQuery: LateOrderQuerySchema })
  .post('/late-order-query', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LateOrderQuery',
    response: { 200: t.Void() },
    detail: {
      tags: ['Consumer Queries Webhooks', 'publicly-accessible'],
      summary: 'late order query, restaurant response required',
      description:
        'This webhook will be invoked when a late order query has been raised and a restaurant response is required.',
      operationId: 'postLateOrderQuery',
    },
  })
