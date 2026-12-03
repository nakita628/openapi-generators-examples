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
  CollectionsPaymentPromiseSchema,
} from '../../components/schemas'
import { CollectionsPaymentPromisesModel } from './model'

export const collectionsPaymentPromises = new Elysia()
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
    CollectionsPaymentPromise: CollectionsPaymentPromiseSchema,
  })
  .get('/collections_payment_promises', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CollectionsPaymentPromisesModel.list_collections_payment_promisesQuery,
    headers: CollectionsPaymentPromisesModel.list_collections_payment_promisesHeaders,
    response: {
      200: CollectionsPaymentPromisesModel.list_collections_payment_promisesResponse200,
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
      tags: ['collections_payment_promises'],
      summary: 'List collections payment promises',
      description:
        'Lists collections payment promises. All filters are optional; without filters, promises are returned newest first.\n',
      operationId: 'list_collections_payment_promises',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/collections_payment_promises', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CollectionsPaymentPromisesModel.create_a_collections_payment_promiseHeaders,
    body: CollectionsPaymentPromisesModel.create_a_collections_payment_promiseBody,
    response: {
      200: CollectionsPaymentPromisesModel.create_a_collections_payment_promiseResponse200,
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
      tags: ['collections_payment_promises'],
      summary: 'Create a collections payment promise',
      description:
        "Creates a collections payment promise that records a customer's commitment to pay by `promised_on`. The response is a list with one promise for each covered invoice.\n\nTo cover one invoice, pass `invoice_id` and an `amount` equal to that invoice's amount due. That invoice must not already have an active promise. Without `invoice_id`, open invoices are covered oldest due date first, and invoices that already have an active promise are skipped. `amount` must equal the combined amount due of the invoices covered in that order. Any other amount is rejected. If open invoices span more than one currency, pass `currency_code`.\n\nEach covered invoice's active reminder sequence is paused until you resume it. It does not resume when the promise ends. Without `invoice_id`, the request is rejected when the customer has more than 200 open invoices or active promises.\n",
      operationId: 'create_a_collections_payment_promise',
      security: [{ BasicAuth: [] }],
    },
  })
  .post(
    '/collections_payment_promises/:collections-payment-promise-id/cancel',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: CollectionsPaymentPromisesModel.cancel_a_collections_payment_promiseParams,
      headers: CollectionsPaymentPromisesModel.cancel_a_collections_payment_promiseHeaders,
      response: {
        200: CollectionsPaymentPromisesModel.cancel_a_collections_payment_promiseResponse200,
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
        tags: ['collections_payment_promises'],
        summary: 'Cancel a collections payment promise',
        description:
          "Cancels an active collections payment promise. Cancelling does not resume the invoice's reminder sequence.\n\nA promise can also end automatically. When the invoice is paid, the promise becomes `fulfilled` or `broken`. When the invoice is voided, written off, or deleted, the promise becomes `cancelled`.\n",
        operationId: 'cancel_a_collections_payment_promise',
        security: [{ BasicAuth: [] }],
      },
    },
  )
  .get(
    '/collections_payment_promises/:collections-payment-promise-id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: CollectionsPaymentPromisesModel.retrieve_a_payment_promiseParams,
      headers: CollectionsPaymentPromisesModel.retrieve_a_payment_promiseHeaders,
      response: {
        200: CollectionsPaymentPromisesModel.retrieve_a_payment_promiseResponse200,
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
        tags: ['collections_payment_promises'],
        summary: 'Retrieve a payment promise',
        description: 'Retrieves a collections payment promise by ID.\n',
        operationId: 'retrieve_a_payment_promise',
        security: [{ BasicAuth: [] }],
      },
    },
  )
  .post(
    '/collections_payment_promises/:collections-payment-promise-id',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: CollectionsPaymentPromisesModel.update_a_collections_payment_promiseParams,
      headers: CollectionsPaymentPromisesModel.update_a_collections_payment_promiseHeaders,
      body: CollectionsPaymentPromisesModel.update_a_collections_payment_promiseBody,
      response: {
        200: CollectionsPaymentPromisesModel.update_a_collections_payment_promiseResponse200,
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
        tags: ['collections_payment_promises'],
        summary: 'Update a collections payment promise',
        description:
          'Updates an active collections payment promise. You can change `promised_on`, `reason`, or `promised_by`; omitted parameters remain unchanged.\n',
        operationId: 'update_a_collections_payment_promise',
        security: [{ BasicAuth: [] }],
      },
    },
  )
