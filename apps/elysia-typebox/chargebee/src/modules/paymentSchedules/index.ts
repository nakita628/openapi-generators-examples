import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  PaymentScheduleSchema,
} from '../../components/schemas'
import { PaymentSchedulesModel } from './model'

export const paymentSchedules = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    PaymentSchedule: PaymentScheduleSchema,
  })
  .get('/payment_schedules', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PaymentSchedulesModel.list_payment_schedulesQuery,
    headers: PaymentSchedulesModel.list_payment_schedulesHeaders,
    response: {
      200: PaymentSchedulesModel.list_payment_schedulesResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['payment_schedules'],
      summary: 'List payment schedules',
      description:
        'Returns a list of payment schedules that match **all** the specified filter conditions. The list is sorted by `updated_at` in descending order. Use `limit` and `offset` to paginate through the results.\n\nUse `invoice_id` to restrict results to one or more invoices. To fetch schedules for a single invoice by path, use the [Retrieve payment schedules for an invoice](/docs/api/invoices/retrieve-payment-schedules-for-an-invoice) API.\n',
      operationId: 'list_payment_schedules',
      security: [{ BasicAuth: [] }],
    },
  })
