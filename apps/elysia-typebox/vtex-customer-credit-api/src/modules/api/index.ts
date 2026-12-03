import { Elysia, t } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .get('/api/creditcontrol/accounts', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.SearchallaccountsHeaders,
    response: { 200: t.Void() },
    detail: { tags: ['Account'], summary: 'Search all accounts', operationId: 'Searchallaccounts' },
  })
  .post('/api/creditcontrol/accounts', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.OpenanAccountHeaders,
    body: ApiModel.OpenanAccountBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Open an Account',
      description: 'Open an account.',
      operationId: 'OpenanAccount',
    },
  })
  .put('/api/creditcontrol/accounts/:creditAccountId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.OpenorChangeAccountParams,
    headers: ApiModel.OpenorChangeAccountHeaders,
    body: ApiModel.OpenorChangeAccountBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Open or Change Account',
      description: 'Open or Change an account.',
      operationId: 'OpenorChangeAccount',
    },
  })
  .get('/api/creditcontrol/accounts/:creditAccountId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RetrieveaAccountbyIdParams,
    headers: ApiModel.RetrieveaAccountbyIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Retrieve an Account by Id',
      description: 'Retrieve an account by id.',
      operationId: 'RetrieveaAccountbyId',
    },
  })
  .put('/api/creditcontrol/accounts/:creditAccountId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateemailanddescriptionofaaccountParams,
    headers: ApiModel.UpdateemailanddescriptionofaaccountHeaders,
    body: ApiModel.UpdateemailanddescriptionofaaccountBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Update email and description of a account',
      description: 'Update a checking account.',
      operationId: 'Updateemailanddescriptionofaaccount',
    },
  })
  .delete('/api/creditcontrol/accounts/:creditAccountId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.CloseanAccountParams,
    headers: ApiModel.CloseanAccountHeaders,
    body: ApiModel.CloseanAccountBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Close an Account',
      description: 'Closes an account.',
      operationId: 'CloseanAccount',
    },
  })
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/creditlimit',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ChangecreditlimitofanAccountParams,
      headers: ApiModel.ChangecreditlimitofanAccountHeaders,
      body: ApiModel.ChangecreditlimitofanAccountBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Account'],
        summary: 'Change credit limit of an Account',
        description: 'Increase the credit limit of an account.',
        operationId: 'ChangecreditlimitofanAccount',
      },
    },
  )
  .post('/api/creditcontrol/accounts/:creditAccountId/holders', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AddanaccountHolderParams,
    headers: ApiModel.AddanaccountHolderHeaders,
    body: ApiModel.AddanaccountHolderBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Add an account Holder',
      operationId: 'AddanaccountHolder',
    },
  })
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId/holders/:holderId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DeleteanaccountholderParams,
      headers: ApiModel.DeleteanaccountholderHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Account'],
        summary: 'Delete an account holder',
        operationId: 'Deleteanaccountholder',
      },
    },
  )
  .get('/api/creditcontrol/accounts/:creditAccountId/invoices', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.SearchallinvoicesofaAccountParams,
    headers: ApiModel.SearchallinvoicesofaAccountHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Retrieve invoice by creditAccountId',
      description:
        "Returns associated invoices by specified creditAccountId, the param that identifies a client in VTEX's system.",
      operationId: 'SearchallinvoicesofaAccount',
    },
  })
  .get(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RetrieveInvoicebyIdParams,
      headers: ApiModel.RetrieveInvoicebyIdHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Invoices'],
        summary: 'Retrieve Invoice by Id',
        description:
          'Returns associated data for the specified Invoice Id, like status  and value, for example.',
        operationId: 'RetrieveInvoicebyId',
      },
    },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId',
    ({ params, query, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ChangeInvoiceParams,
      query: ApiModel.ChangeInvoiceQuery,
      headers: ApiModel.ChangeInvoiceHeaders,
      body: ApiModel.ChangeInvoiceBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Invoices'],
        summary: 'Change Invoice',
        description: "Updates invoice's attributes `status`, `paymentLink` and `observation`.",
        operationId: 'ChangeInvoice',
      },
    },
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CancelInvoiceParams,
      headers: ApiModel.CancelInvoiceHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Invoices'],
        summary: 'Cancel Invoice',
        description: "Changes invoice's status from ancells invoice by specified Id.",
        operationId: 'CancelInvoice',
      },
    },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId/payments',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.MarkaninvoiceasPaidParams,
      headers: ApiModel.MarkaninvoiceasPaidHeaders,
      body: ApiModel.MarkaninvoiceasPaidBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Invoices'],
        summary: 'Mark an invoice as Paid',
        description: 'Pay an invoice.',
        operationId: 'MarkaninvoiceasPaid',
      },
    },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId/postponement',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.PostponeaninvoiceParams,
      headers: ApiModel.PostponeaninvoiceHeaders,
      body: ApiModel.PostponeaninvoiceBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Invoices'],
        summary: 'Postpone an invoice',
        description: 'Postpone an invoice.',
        operationId: 'Postponeaninvoice',
      },
    },
  )
  .get('/api/creditcontrol/accounts/:creditAccountId/statements', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AccountstatementsParams,
    headers: ApiModel.AccountstatementsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Account'],
      summary: 'Account statements',
      description: 'Get the account statements.',
      operationId: 'Accountstatements',
    },
  })
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/statements/:statementId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.DecreasebalanceofanaccountParams,
      headers: ApiModel.DecreasebalanceofanaccountHeaders,
      body: ApiModel.DecreasebalanceofanaccountBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Account'],
        summary: 'Decrease balance of an account',
        description: 'Create a debit value updating the account BALANCE.',
        operationId: 'Decreasebalanceofanaccount',
      },
    },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/tolerance',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.ChangetoleranceofanaccountParams,
      headers: ApiModel.ChangetoleranceofanaccountHeaders,
      body: ApiModel.ChangetoleranceofanaccountBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Account'],
        summary: 'Change tolerance of an account',
        description: 'Increase the credit limit of a checking account.',
        operationId: 'Changetoleranceofanaccount',
      },
    },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/transaction',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CreateaPreAuthorizationParams,
      headers: ApiModel.CreateaPreAuthorizationHeaders,
      body: ApiModel.CreateaPreAuthorizationBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Account'],
        summary: 'Create a Pre Authorization',
        operationId: 'CreateaPreAuthorization',
      },
    },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CreateaPreAuthorizationUsingidParams,
      headers: ApiModel.CreateaPreAuthorizationUsingidHeaders,
      body: ApiModel.CreateaPreAuthorizationUsingidBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Account'],
        summary: 'Create a Pre Authorization (using id)',
        operationId: 'CreateaPreAuthorization(usingid)',
      },
    },
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CancelaPreAuthorizationParams,
      headers: ApiModel.CancelaPreAuthorizationHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Account'],
        summary: 'Cancel a Pre Authorization',
        operationId: 'CancelaPreAuthorization',
      },
    },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId/refunds',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.PartialorTotalRefundaSettlementParams,
      headers: ApiModel.PartialorTotalRefundaSettlementHeaders,
      body: ApiModel.PartialorTotalRefundaSettlementBody,
      response: { 200: ApiModel.PartialorTotalRefundaSettlementResponse200 },
      detail: {
        tags: ['Account'],
        summary: 'Partial or Total Refund a Settlement',
        description: 'Refund a value from a already settled transaction.',
        operationId: 'PartialorTotalRefundaSettlement',
      },
    },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId/settlement',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CreateorUpdateSettlementParams,
      headers: ApiModel.CreateorUpdateSettlementHeaders,
      body: ApiModel.CreateorUpdateSettlementBody,
      response: { 200: ApiModel.CreateorUpdateSettlementResponse200 },
      detail: {
        tags: ['Account'],
        summary: 'Create or Update Settlement',
        description: 'Debit a value from checking account.',
        operationId: 'CreateorUpdateSettlement',
      },
    },
  )
  .get('/api/creditcontrol/invoices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.SearchallinvoicesQuery,
    headers: ApiModel.SearchallinvoicesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Search all invoices',
      description: 'Returns all invoices according to the informed query params in the request.',
      operationId: 'Searchallinvoices',
    },
  })
  .get('/api/creditcontrol/storeconfig', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.RetrievestoreconfigurationHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Store Configuration'],
      summary: 'Retrieve store configuration',
      description: 'Get store configuration data.',
      operationId: 'Retrievestoreconfiguration',
    },
  })
  .put('/api/creditcontrol/storeconfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.CreateorchangestoreconfigurationHeaders,
    body: ApiModel.CreateorchangestoreconfigurationBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Store Configuration'],
      summary: 'Create or change store configuration',
      description: 'Create or change store configuration data.',
      operationId: 'Createorchangestoreconfiguration',
    },
  })
