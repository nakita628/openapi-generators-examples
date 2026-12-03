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
  PaymentScheduleSchemeSchema,
} from '../../components/schemas'
import { PaymentScheduleSchemesModel } from './model'

export const paymentScheduleSchemes = new Elysia()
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
    PaymentScheduleScheme: PaymentScheduleSchemeSchema,
  })
  .get('/payment_schedule_schemes/:payment-schedule-scheme-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: PaymentScheduleSchemesModel.retrieve_a_payment_schedule_schemeParams,
    headers: PaymentScheduleSchemesModel.retrieve_a_payment_schedule_schemeHeaders,
    response: {
      200: PaymentScheduleSchemesModel.retrieve_a_payment_schedule_schemeResponse200,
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
      tags: ['payment_schedule_schemes'],
      summary: 'Retrieve a payment schedule scheme',
      description: 'This endpoint retrieves an existing payment schedule.\n',
      operationId: 'retrieve_a_payment_schedule_scheme',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/payment_schedule_schemes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PaymentScheduleSchemesModel.list_payment_schedule_schemesQuery,
    headers: PaymentScheduleSchemesModel.list_payment_schedule_schemesHeaders,
    response: {
      200: PaymentScheduleSchemesModel.list_payment_schedule_schemesResponse200,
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
      tags: ['payment_schedule_schemes'],
      summary: 'List payment schedule schemes',
      description:
        'Returns a list of payment schedule schemes that match **all** the specified filter conditions. The list is sorted by `id` in descending order. Use `limit` and `offset` to paginate through the results.\n',
      operationId: 'list_payment_schedule_schemes',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/payment_schedule_schemes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PaymentScheduleSchemesModel.create_a_payment_schedule_schemeHeaders,
    body: PaymentScheduleSchemesModel.create_a_payment_schedule_schemeBody,
    response: {
      200: PaymentScheduleSchemesModel.create_a_payment_schedule_schemeResponse200,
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
      tags: ['payment_schedule_schemes'],
      summary: 'Create a payment schedule scheme',
      description:
        'Creates a payment schedule scheme. After creating a payment schedule scheme, you can use it to generate payment schedules for multiple invoices.\n',
      operationId: 'create_a_payment_schedule_scheme',
      security: [{ BasicAuth: [] }],
    },
  })
  .post(
    '/payment_schedule_schemes/:payment-schedule-scheme-id/delete',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: PaymentScheduleSchemesModel.delete_a_payment_schedule_schemeParams,
      headers: PaymentScheduleSchemesModel.delete_a_payment_schedule_schemeHeaders,
      response: {
        200: PaymentScheduleSchemesModel.delete_a_payment_schedule_schemeResponse200,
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
        tags: ['payment_schedule_schemes'],
        summary: 'Delete a payment schedule scheme',
        description: 'This endpoint deletes a payment schedules created for an invoice.\n',
        operationId: 'delete_a_payment_schedule_scheme',
        security: [{ BasicAuth: [] }],
      },
    },
  )
