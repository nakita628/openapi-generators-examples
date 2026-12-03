import { Elysia, t } from 'elysia'
import {
  LateOrderCompensationOptionSchema,
  LateOrderCompensationQuery2Schema,
  LateOrderCompensationOptionsSchema,
} from '../../components/schemas'
import { LateOrderCompensationQueryModel } from './model'

export const lateOrderCompensationQuery = new Elysia()
  .model({
    LateOrderCompensationOption: LateOrderCompensationOptionSchema,
    LateOrderCompensationQuery2: LateOrderCompensationQuery2Schema,
    LateOrderCompensationOptions: LateOrderCompensationOptionsSchema,
  })
  .post('/late-order-compensation-query', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LateOrderCompensationQuery2',
    response: { 200: t.Void() },
    detail: {
      tags: ['Consumer Queries Webhooks', 'publicly-accessible'],
      summary: 'late order compensation query, restaurant response required',
      description:
        'This webhook will be invoked when a late order compensation query has been raised and a restaurant response is required.',
      operationId: 'postLateOrderCompensationQuery',
    },
  })
