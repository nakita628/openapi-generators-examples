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
  TransactionSchema,
} from '../../components/schemas'
import { TransactionsModel } from './model'

export const transactions = new Elysia()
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
    Transaction: TransactionSchema,
  })
  .get('/transactions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TransactionsModel.list_transactionsQuery,
    headers: TransactionsModel.list_transactionsHeaders,
    response: {
      200: TransactionsModel.list_transactionsResponse200,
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
      tags: ['transactions'],
      summary: 'List transactions',
      description:
        'Lists all the transactions.  \n**Note:**\n\nFor better query performance, we recommend using a `date` filter (for example, `date[after]` or `date[between]`) when listing transactions. If you are already filtering by `updated_at`, you do not need to also filter by `date`.\n',
      operationId: 'list_transactions',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/transactions/:transaction-id/reconcile', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.reconcile_transactionParams,
    headers: TransactionsModel.reconcile_transactionHeaders,
    body: TransactionsModel.reconcile_transactionBody,
    response: {
      200: TransactionsModel.reconcile_transactionResponse200,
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
      tags: ['transactions'],
      summary: 'Reconcile transaction',
      description:
        'Update selected attributes of the transaction resource: `status`, `id_at_gateway`, and `customer_id`. Use this API for reconciliation purposes where the status of a transaction is in [needs_attention](/docs/api/transactions/transaction-object#status) that can be updated to either [success](/docs/api/transactions/transaction-object#status) or [failure](/docs/api/transactions/transaction-object#status) status.\n',
      operationId: 'reconcile_transaction',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/transactions/:transaction-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.retrieve_a_transactionParams,
    headers: TransactionsModel.retrieve_a_transactionHeaders,
    response: {
      200: TransactionsModel.retrieve_a_transactionResponse200,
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
      tags: ['transactions'],
      summary: 'Retrieve a transaction',
      description: 'Retrieve a transaction identified by its unique id.\n',
      operationId: 'retrieve_a_transaction',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/transactions/:transaction-id/refund', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.refund_a_paymentParams,
    headers: TransactionsModel.refund_a_paymentHeaders,
    body: TransactionsModel.refund_a_paymentBody,
    response: {
      200: TransactionsModel.refund_a_paymentResponse200,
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
      tags: ['transactions'],
      summary: 'Refund a payment',
      description:
        'Refunds an online payment. Applicable only for `transaction`s of [type](/docs/api/transactions/transaction-object#type) = `payment`. You can only refund a `transaction` whose [status](/docs/api/transactions/transaction-object#status) is `success`.  \n* Not supported for ach_credit, sepa_credit, cash, check, bank_transfer, other.\n* Contact [Chargebee Support](https://www.chargebee.com/docs/billing/2.0/kb/getting-started/how-to-contact-chargebees-support-team?utm_source=docs_api&utm_medium=content&utm_campaign=support) to enable this endpoint.\n',
      operationId: 'refund_a_payment',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/transactions/:transaction-id/record_refund', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.record_an_offline_refundParams,
    headers: TransactionsModel.record_an_offline_refundHeaders,
    body: TransactionsModel.record_an_offline_refundBody,
    response: {
      200: TransactionsModel.record_an_offline_refundResponse200,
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
      tags: ['transactions'],
      summary: 'Record an offline refund',
      description:
        'Records a refund made offline. Applicable only for `transaction`s of [type](/docs/api/transactions/transaction-object#type) = `payment`.\n',
      operationId: 'record_an_offline_refund',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/transactions/:transaction-id/void', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TransactionsModel.void_an_authorization_transactionParams,
    headers: TransactionsModel.void_an_authorization_transactionHeaders,
    response: {
      200: TransactionsModel.void_an_authorization_transactionResponse200,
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
      tags: ['transactions'],
      summary: 'Void an authorization transaction',
      description:
        "This API voids the specific authorization transaction in order to release the blocked funds from the customer's card. Voiding an already captured or voided transaction is not possible.\n",
      operationId: 'void_an_authorization_transaction',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/transactions/create_authorization', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TransactionsModel.create_an_authorization_paymentHeaders,
    body: TransactionsModel.create_an_authorization_paymentBody,
    response: {
      200: TransactionsModel.create_an_authorization_paymentResponse200,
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
      tags: ['transactions'],
      summary: 'Create an authorization payment',
      description:
        "Authorizes a specific amount in customer's Credit card, which can be collected within a span of time. Read more on authorization and capture [here](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/stripe#auth-and-capture).  \n* Supported only for Card payments.\n* Currently supported only for **Stripe**.\n",
      operationId: 'create_an_authorization_payment',
      security: [{ BasicAuth: [] }],
    },
  })
  .post(
    '/transactions/:transaction-id/delete_offline_transaction',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: TransactionsModel.delete_an_offline_transactionParams,
      headers: TransactionsModel.delete_an_offline_transactionHeaders,
      body: TransactionsModel.delete_an_offline_transactionBody,
      response: {
        200: TransactionsModel.delete_an_offline_transactionResponse200,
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
        tags: ['transactions'],
        summary: 'Delete an offline transaction',
        description:
          'This API deletes an offline transaction. However, to delete an offline transaction all payment allocations associated with the transaction must be removed.\n',
        operationId: 'delete_an_offline_transaction',
        security: [{ BasicAuth: [] }],
      },
    },
  )
