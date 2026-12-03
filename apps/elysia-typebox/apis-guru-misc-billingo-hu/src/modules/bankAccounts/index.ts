import { Elysia, t } from 'elysia'
import {
  BankAccountSchema,
  BankAccountListSchema,
  ClientErrorSchema,
  ClientErrorResponseSchema,
  CurrencySchema,
  ServerErrorSchema,
  ServerErrorResponseSchema,
  ValidationErrorSchema,
  ValidationErrorResponseSchema,
} from '../../components/schemas'
import { BankAccountsModel } from './model'

export const bankAccounts = new Elysia()
  .model({
    BankAccount: BankAccountSchema,
    BankAccountList: BankAccountListSchema,
    ClientError: ClientErrorSchema,
    ClientErrorResponse: ClientErrorResponseSchema,
    Currency: CurrencySchema,
    ServerError: ServerErrorSchema,
    ServerErrorResponse: ServerErrorResponseSchema,
    ValidationError: ValidationErrorSchema,
    ValidationErrorResponse: ValidationErrorResponseSchema,
  })
  .get('/bank-accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: BankAccountsModel.ListBankAccountQuery,
    response: {
      200: 'BankAccountList',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['BankAccount'],
      summary: 'List all bank account',
      description:
        'Returns a list of your bank accounts. The bank accounts are returned sorted by creation date, with the most recent bank account appearing first.',
      operationId: 'ListBankAccount',
    },
  })
  .post('/bank-accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BankAccount',
    response: {
      201: 'BankAccount',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      403: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['BankAccount'],
      summary: 'Create a bank account',
      description:
        'Create a new bank account. Returns a bank account object if the create is succeded.',
      operationId: 'CreateBankAccount',
    },
  })
  .get('/bank-accounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BankAccountsModel.GetBankAccountParams,
    response: {
      200: 'BankAccount',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      404: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['BankAccount'],
      summary: 'Retrieve a bank account',
      description: 'Retrieves the details of an existing bank account.',
      operationId: 'GetBankAccount',
    },
  })
  .put('/bank-accounts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BankAccountsModel.UpdateBankAccountParams,
    body: 'BankAccount',
    response: {
      200: 'BankAccount',
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      403: 'ClientErrorResponse',
      404: 'ClientErrorResponse',
      422: 'ValidationErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['BankAccount'],
      summary: 'Update a bank account',
      description:
        'Update an existing bank accounts. Returns a bank account object if the update is succeded.',
      operationId: 'UpdateBankAccount',
    },
  })
  .delete('/bank-accounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: BankAccountsModel.DeleteBankAccountParams,
    response: {
      204: t.Void(),
      400: 'ClientErrorResponse',
      401: 'ClientErrorResponse',
      403: 'ClientErrorResponse',
      404: 'ClientErrorResponse',
      500: 'ServerErrorResponse',
    },
    detail: {
      tags: ['BankAccount'],
      summary: 'Delete a bank account',
      description: 'Delete an existing bank account.',
      operationId: 'DeleteBankAccount',
    },
  })
