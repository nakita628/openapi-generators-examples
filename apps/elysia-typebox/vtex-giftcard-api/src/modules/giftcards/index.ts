import { Elysia } from 'elysia'
import {
  CancelGiftCardTransactionRequestSchema,
  CartSchema,
  Cart1Schema,
  ClientSchema,
  ClientProfileSchema,
  CreateGiftCardTransactionRequestSchema,
  GetGiftCardusingJSONRequestSchema,
  ItemSchema,
  Item1Schema,
  Item2Schema,
  OrderInfoSchema,
  PagingSchema,
  PriceTagSchema,
  SelfSchema,
  SettleGiftCardTransactionRequestSchema,
  ShippingSchema,
  TransactionsSchema,
  ResponseSchema,
  Response2Schema,
  Response3Schema,
  Response5Schema,
  Response6Schema,
  Response7Schema,
} from '../../components/schemas'
import { GiftcardsModel } from './model'

export const giftcards = new Elysia()
  .model({
    CancelGiftCardTransactionRequest: CancelGiftCardTransactionRequestSchema,
    Cart: CartSchema,
    Cart1: Cart1Schema,
    Client: ClientSchema,
    ClientProfile: ClientProfileSchema,
    CreateGiftCardTransactionRequest: CreateGiftCardTransactionRequestSchema,
    GetGiftCardusingJSONRequest: GetGiftCardusingJSONRequestSchema,
    Item: ItemSchema,
    Item1: Item1Schema,
    Item2: Item2Schema,
    OrderInfo: OrderInfoSchema,
    Paging: PagingSchema,
    PriceTag: PriceTagSchema,
    Self: SelfSchema,
    SettleGiftCardTransactionRequest: SettleGiftCardTransactionRequestSchema,
    Shipping: ShippingSchema,
    Transactions: TransactionsSchema,
    Response: ResponseSchema,
    Response2: Response2Schema,
    Response3: Response3Schema,
    Response5: Response5Schema,
    Response6: Response6Schema,
    Response7: Response7Schema,
  })
  .post('/giftcards', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: GiftcardsModel.CreateGiftCardHeaders,
    response: { 200: 'Response' },
    detail: {
      tags: ['Gift Card'],
      summary: 'Create GiftCard',
      description: 'Creates a GiftCard for a specific user',
      operationId: 'CreateGiftCard',
    },
  })
  .post('/giftcards/_search', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GiftcardsModel.GetGiftCardusingJSONHeaders,
    body: 'GetGiftCardusingJSONRequest',
    response: { 200: 'Response2' },
    detail: {
      tags: ['Gift Card'],
      summary: 'Get GiftCard using JSON',
      description: 'Returns the giftcards based on the cart data.',
      operationId: 'GetGiftCardusingJSON',
    },
  })
  .get('/giftcards/:giftCardID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GiftcardsModel.GetGiftCardbyIDParams,
    headers: GiftcardsModel.GetGiftCardbyIDHeaders,
    response: { 200: 'Response' },
    detail: {
      tags: ['Gift Card'],
      summary: 'Get GiftCard by ID',
      description: 'Returns associated data for a specified giftcardId.',
      operationId: 'GetGiftCardbyID',
    },
  })
  .get('/giftcards/:giftCardID/transactions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GiftcardsModel.GetGiftCardTransactionsParams,
    headers: GiftcardsModel.GetGiftCardTransactionsHeaders,
    response: { 200: GiftcardsModel.GetGiftCardTransactionsResponse200 },
    detail: {
      tags: ['Transaction'],
      summary: 'Get GiftCard Transactions',
      description: 'Returns all transaction of a giftcard.',
      operationId: 'GetGiftCardTransactions',
    },
  })
  .post('/giftcards/:giftCardID/transactions', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: GiftcardsModel.CreateGiftCardTransactionParams,
    headers: GiftcardsModel.CreateGiftCardTransactionHeaders,
    body: 'CreateGiftCardTransactionRequest',
    response: { 200: 'Response3' },
    detail: {
      tags: ['Transaction'],
      summary: 'Create GiftCard Transaction',
      description: 'Register a new giftcard transaction and authorize the item reservation.',
      operationId: 'CreateGiftCardTransaction',
    },
  })
  .get('/giftcards/:giftCardID/transactions/:transactionID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: GiftcardsModel.GetGiftCardTransactionbyIDParams,
    headers: GiftcardsModel.GetGiftCardTransactionbyIDHeaders,
    response: { 200: 'Response5' },
    detail: {
      tags: ['Transaction'],
      summary: 'Get GiftCard Transaction by ID',
      operationId: 'GetGiftCardTransactionbyID',
    },
  })
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID/authorization',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: GiftcardsModel.GetTransactionAuthorizationsParams,
      headers: GiftcardsModel.GetTransactionAuthorizationsHeaders,
      response: { 200: 'Response6' },
      detail: {
        tags: ['Transaction'],
        summary: 'Get Transaction Authorizations',
        description: 'Returns the giftcard transaction authorizations.',
        operationId: 'GetTransactionAuthorizations',
      },
    },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID/cancellations',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: GiftcardsModel.GetTransactionCancellationsParams,
      headers: GiftcardsModel.GetTransactionCancellationsHeaders,
      response: { 200: GiftcardsModel.GetTransactionCancellationsResponse200 },
      detail: {
        tags: ['Transaction'],
        summary: 'Get Transaction Cancellations',
        description: 'Returns the giftcard transaction cancellations.',
        operationId: 'GetTransactionCancellations',
      },
    },
  )
  .post(
    '/giftcards/:giftCardID/transactions/:transactionID/cancellations',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: GiftcardsModel.CancelGiftCardTransactionParams,
      headers: GiftcardsModel.CancelGiftCardTransactionHeaders,
      body: 'CancelGiftCardTransactionRequest',
      response: { 200: 'Response6' },
      detail: {
        tags: ['Transaction'],
        summary: 'Cancel GiftCard Transaction',
        description:
          'Creates a cancellation in the transaction. Cancel a item reservation or create a refund.',
        operationId: 'CancelGiftCardTransaction',
      },
    },
  )
  .get(
    '/giftcards/:giftCardID/transactions/:transactionID/settlements',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: GiftcardsModel.GetTransactionSettlementsParams,
      headers: GiftcardsModel.GetTransactionSettlementsHeaders,
      response: { 200: GiftcardsModel.GetTransactionSettlementsResponse200 },
      detail: {
        tags: ['Transaction'],
        summary: 'Get Transaction Settlements',
        description: 'Returns the giftcard transaction settlements.',
        operationId: 'GetTransactionSettlements',
      },
    },
  )
  .post(
    '/giftcards/:giftCardID/transactions/:transactionID/settlements',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: GiftcardsModel.SettleGiftCardTransactionParams,
      headers: GiftcardsModel.SettleGiftCardTransactionHeaders,
      body: 'SettleGiftCardTransactionRequest',
      response: { 200: 'Response6' },
      detail: {
        tags: ['Transaction'],
        summary: 'Settle GiftCard Transaction',
        description: 'Creates a giftcard transaction settlement.',
        operationId: 'SettleGiftCardTransaction',
      },
    },
  )
