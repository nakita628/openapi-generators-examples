import { Elysia } from 'elysia'
import {
  CallElementSchema,
  CallListResponseSchema,
  DataHeaderSchema,
  ErrorSchema,
  ErrorResponseSchema,
  FieldErrorSchema,
  MessageSchema,
  MessageListResponseSchema,
  MetaSchema,
  PaginationSchema,
  ProtocolHeaderSchema,
  QosResponseSchema,
  SearchObjectSchema,
  SearchTransactionQosSchema,
  SearchTransactionRtcpSchema,
  SearchTransactionRtcpListSchema,
  SearchTransactionRtpSchema,
  SearchTransactionRtpListSchema,
  TransactionSessionRequestSchema,
} from '../../components/schemas'
import { TransactionsModel } from './model'

export const transactions = new Elysia()
  .model({
    CallElement: CallElementSchema,
    CallListResponse: CallListResponseSchema,
    DataHeader: DataHeaderSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    FieldError: FieldErrorSchema,
    Message: MessageSchema,
    MessageListResponse: MessageListResponseSchema,
    Meta: MetaSchema,
    Pagination: PaginationSchema,
    ProtocolHeader: ProtocolHeaderSchema,
    QosResponse: QosResponseSchema,
    SearchObject: SearchObjectSchema,
    SearchTransactionQos: SearchTransactionQosSchema,
    SearchTransactionRtcp: SearchTransactionRtcpSchema,
    SearchTransactionRtcpList: SearchTransactionRtcpListSchema,
    SearchTransactionRtp: SearchTransactionRtpSchema,
    SearchTransactionRtpList: SearchTransactionRtpListSchema,
    TransactionSessionRequest: TransactionSessionRequestSchema,
  })
  .get('/transactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: TransactionsModel.transactionsListQuery,
    response: {
      200: 'CallListResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Transactions'],
      summary: 'Transaction search (simple filters)',
      operationId: 'transactionsList',
    },
  })
  .post('/transactions/search', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SearchObject',
    response: {
      200: 'CallListResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Transactions'],
      summary: 'Advanced transaction search',
      operationId: 'transactionsSearch',
    },
  })
  .post('/transactions/messages', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransactionSessionRequest',
    response: {
      200: 'MessageListResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Transactions'],
      summary: 'Transaction messages',
      operationId: 'transactionMessagesList',
    },
  })
  .post('/transactions/qos', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransactionSessionRequest',
    response: {
      200: 'QosResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Transactions'],
      summary: 'Transaction QoS',
      operationId: 'transactionQosGet',
    },
  })
