import { Elysia, t } from 'elysia'
import { GiftcardprovidersModel } from './model'

export const giftcardproviders = new Elysia()
  .get('/giftcardproviders', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: GiftcardprovidersModel.ListAllGiftCardProvidersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Provider'],
      summary: 'List All GiftCard Providers',
      description: 'Returns a collection of giftcard providers from a store.',
      operationId: 'ListAllGiftCardProviders',
    },
  })
  .put('/giftcardproviders/:giftCardProviderID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GiftcardprovidersModel.CreateUpdateGiftCardProviderbyIDParams,
    headers: GiftcardprovidersModel.CreateUpdateGiftCardProviderbyIDHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Provider'],
      summary: 'Create/Update GiftCard Provider by ID',
      description: 'Create or update a giftcard provider from a store.',
      operationId: 'Create/UpdateGiftCardProviderbyID',
    },
  })
  .delete('/giftcardproviders/:giftCardProviderID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GiftcardprovidersModel.DeleteGiftCardProviderbyIDParams,
    headers: GiftcardprovidersModel.DeleteGiftCardProviderbyIDHeaders,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Provider'],
      summary: 'Delete GiftCard Provider by ID',
      description: 'Delete a giftcard provider from a store.',
      operationId: 'DeleteGiftCardProviderbyID',
    },
  })
  .post('/giftcardproviders/:giftCardProviderID/giftcards', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GiftcardprovidersModel.CreateGiftCardinGiftCardProviderParams,
    headers: GiftcardprovidersModel.CreateGiftCardinGiftCardProviderHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Transaction'],
      summary: 'Create GiftCard in GiftCard Provider',
      description: 'Creates a giftcard in a giftcard provider.',
      operationId: 'CreateGiftCardinGiftCardProvider',
    },
  })
  .post('/giftcardproviders/:giftCardProviderID/giftcards/_search', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GiftcardprovidersModel.GetGiftCardfromGiftCardProviderParams,
    headers: GiftcardprovidersModel.GetGiftCardfromGiftCardProviderHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Transaction'],
      summary: 'Get GiftCard from GiftCard Provider',
      description: 'Returns all giftcards from a giftcard provider according to the filters.',
      operationId: 'GetGiftCardfromGiftCardProvider',
    },
  })
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: GiftcardprovidersModel.GetGiftCardfromGiftCardProviderbyIDParams,
      headers: GiftcardprovidersModel.GetGiftCardfromGiftCardProviderbyIDHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Transaction'],
        summary: 'Get GiftCard from GiftCard Provider by ID',
        description: 'Returns a specific giftcard from a giftcard provider.',
        operationId: 'GetGiftCardfromGiftCardProviderbyID',
      },
    },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: GiftcardprovidersModel.ListAllGiftCardTransactionsParams,
      headers: GiftcardprovidersModel.ListAllGiftCardTransactionsHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Transaction'],
        summary: 'List All GiftCard Transactions',
        description: 'Return all transaction from a giftcard.',
        operationId: 'ListAllGiftCardTransactions',
      },
    },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: GiftcardprovidersModel.CreateGiftCardTransactionParams,
      headers: GiftcardprovidersModel.CreateGiftCardTransactionHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Transaction'],
        summary: 'Create GiftCard Transaction',
        description: 'Creates a transaction to a giftcard.',
        operationId: 'CreateGiftCardTransaction',
      },
    },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:transactionID/cancellations',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: GiftcardprovidersModel.ListAllGiftCardCancellationTransactionsParams,
      headers: GiftcardprovidersModel.ListAllGiftCardCancellationTransactionsHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Transaction'],
        summary: 'List All GiftCard Cancellation Transactions',
        description: 'Returns a collection of cancellation transactions from a giftcard.',
        operationId: 'ListAllGiftCardCancellationTransactions',
      },
    },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:transactionID/cancellations',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: GiftcardprovidersModel.CreateGiftCardCancellationTransactionParams,
      headers: GiftcardprovidersModel.CreateGiftCardCancellationTransactionHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Transaction'],
        summary: 'Create GiftCard Cancellation Transaction',
        description: 'Creates a cancellation transaction to a giftcard.',
        operationId: 'CreateGiftCardCancellationTransaction',
      },
    },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:transactionID/settlements',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: GiftcardprovidersModel.ListAllGiftCardSettlementTransactionsParams,
      headers: GiftcardprovidersModel.ListAllGiftCardSettlementTransactionsHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Transaction'],
        summary: 'List All GiftCard Settlement Transactions',
        description: 'Returns a collection of settlement transactions from a giftcard.',
        operationId: 'ListAllGiftCardSettlementTransactions',
      },
    },
  )
  .post(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:transactionID/settlements',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: GiftcardprovidersModel.CreateGiftCardSettlementTransactionParams,
      headers: GiftcardprovidersModel.CreateGiftCardSettlementTransactionHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Transaction'],
        summary: 'Create GiftCard Settlement Transaction',
        description: 'Creates a settlement transaction to a giftcard.',
        operationId: 'CreateGiftCardSettlementTransaction',
      },
    },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:transactionID',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: GiftcardprovidersModel.GetGiftCardTransactionbyIDParams,
      headers: GiftcardprovidersModel.GetGiftCardTransactionbyIDHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Transaction'],
        summary: 'Get GiftCard Transaction by ID',
        description: 'Returns a specific transaction from a giftcard.',
        operationId: 'GetGiftCardTransactionbyID',
      },
    },
  )
  .get(
    '/giftcardproviders/:giftCardProviderID/giftcards/:giftCardID/transactions/:transactionID/authorization',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: GiftcardprovidersModel.GetGiftCardAuthorizationTransactionParams,
      headers: GiftcardprovidersModel.GetGiftCardAuthorizationTransactionHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Transaction'],
        summary: 'Get GiftCard Authorization Transaction',
        description: 'Returns the transaction authorization info.',
        operationId: 'GetGiftCardAuthorizationTransaction',
      },
    },
  )
  .get('/giftcardproviders/:giftCardProviderID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GiftcardprovidersModel.GetGiftCardProviderbyIDParams,
    headers: GiftcardprovidersModel.GetGiftCardProviderbyIDHeaders,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Provider'],
      summary: 'Get GiftCard Provider by ID',
      description: 'Returns a giftcard provider from a store.',
      operationId: 'GetGiftCardProviderbyID',
    },
  })
