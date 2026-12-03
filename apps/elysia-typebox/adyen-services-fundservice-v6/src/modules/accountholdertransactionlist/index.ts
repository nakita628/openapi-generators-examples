import { Elysia } from 'elysia'
import {
  AccountHolderTransactionListRequestSchema,
  AccountHolderTransactionListResponseSchema,
  AccountTransactionListSchema,
  AmountSchema,
  BankAccountDetailSchema,
  ErrorFieldTypeSchema,
  FieldTypeSchema,
  ServiceErrorSchema,
  TransactionSchema,
  TransactionListForAccountSchema,
} from '../../components/schemas'
import { AccountholdertransactionlistModel } from './model'

export const accountholdertransactionlist = new Elysia()
  .model({
    AccountHolderTransactionListRequest: AccountHolderTransactionListRequestSchema,
    AccountHolderTransactionListResponse: AccountHolderTransactionListResponseSchema,
    AccountTransactionList: AccountTransactionListSchema,
    Amount: AmountSchema,
    BankAccountDetail: BankAccountDetailSchema,
    ErrorFieldType: ErrorFieldTypeSchema,
    FieldType: FieldTypeSchema,
    ServiceError: ServiceErrorSchema,
    Transaction: TransactionSchema,
    TransactionListForAccount: TransactionListForAccountSchema,
  })
  .post('/accountHolderTransactionList', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AccountHolderTransactionListRequest',
    response: {
      200: 'AccountHolderTransactionListResponse',
      202: 'AccountHolderTransactionListResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['General'],
      summary: 'Get a list of transactions',
      description:
        "Returns a list of transactions for an account holder's accounts. You can specify the accounts and transaction statuses to be included on the list. The call returns a maximum of 50 transactions for each account. To retrieve all transactions, you must make another call with the 'page' value incremented. Transactions are listed in chronological order, with the most recent transaction first.",
      operationId: 'post-accountHolderTransactionList',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
