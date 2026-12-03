import { Elysia, t } from 'elysia'
import {
  ElementSchema,
  ErrorSchema,
  LinkedTransactionSchema,
  LinkedTransactionsSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { LinkedtransactionsModel } from './model'

export const linkedtransactions = new Elysia()
  .model({
    Element: ElementSchema,
    Error: ErrorSchema,
    LinkedTransaction: LinkedTransactionSchema,
    LinkedTransactions: LinkedTransactionsSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/LinkedTransactions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: LinkedtransactionsModel.getLinkedTransactionsQuery,
    headers: LinkedtransactionsModel.getLinkedTransactionsHeaders,
    response: { 200: 'LinkedTransactions' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves linked transactions (billable expenses)',
      operationId: 'getLinkedTransactions',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .put('/LinkedTransactions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: LinkedtransactionsModel.createLinkedTransactionHeaders,
    body: 'LinkedTransaction',
    response: { 200: 'LinkedTransactions', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates linked transactions (billable expenses)',
      operationId: 'createLinkedTransaction',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/LinkedTransactions/:LinkedTransactionID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LinkedtransactionsModel.getLinkedTransactionParams,
    headers: LinkedtransactionsModel.getLinkedTransactionHeaders,
    response: { 200: 'LinkedTransactions' },
    detail: {
      tags: ['Accounting'],
      summary:
        'Retrieves a specific linked transaction (billable expenses) using a unique linked transaction Id',
      operationId: 'getLinkedTransaction',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .post('/LinkedTransactions/:LinkedTransactionID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: LinkedtransactionsModel.updateLinkedTransactionParams,
    headers: LinkedtransactionsModel.updateLinkedTransactionHeaders,
    body: 'LinkedTransactions',
    response: { 200: 'LinkedTransactions', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates a specific linked transactions (billable expenses)',
      operationId: 'updateLinkedTransaction',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .delete('/LinkedTransactions/:LinkedTransactionID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: LinkedtransactionsModel.deleteLinkedTransactionParams,
    headers: LinkedtransactionsModel.deleteLinkedTransactionHeaders,
    response: { 204: t.Void(), 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Deletes a specific linked transactions (billable expenses)',
      operationId: 'deleteLinkedTransaction',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
