import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  ReturnAddressSchema,
  ReturnAddressAddressSchema,
  ReturnaddressCustomBatchRequestSchema,
  ReturnaddressCustomBatchRequestEntrySchema,
  ReturnaddressCustomBatchResponseSchema,
  ReturnaddressCustomBatchResponseEntrySchema,
  ReturnaddressListResponseSchema,
} from '../../components/schemas'
import { ReturnaddressModel } from './model'

export const returnaddress = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    ReturnAddress: ReturnAddressSchema,
    ReturnAddressAddress: ReturnAddressAddressSchema,
    ReturnaddressCustomBatchRequest: ReturnaddressCustomBatchRequestSchema,
    ReturnaddressCustomBatchRequestEntry: ReturnaddressCustomBatchRequestEntrySchema,
    ReturnaddressCustomBatchResponse: ReturnaddressCustomBatchResponseSchema,
    ReturnaddressCustomBatchResponseEntry: ReturnaddressCustomBatchResponseEntrySchema,
    ReturnaddressListResponse: ReturnaddressListResponseSchema,
  })
  .post('/returnaddress/batch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ReturnaddressModel.contentReturnaddressCustombatchQuery,
    body: 'ReturnaddressCustomBatchRequest',
    response: { 200: 'ReturnaddressCustomBatchResponse' },
    detail: {
      tags: ['returnaddress'],
      description: 'Batches multiple return address related calls in a single request.',
      operationId: 'content.returnaddress.custombatch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/returnaddress', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReturnaddressModel.contentReturnaddressListParams,
    query: ReturnaddressModel.contentReturnaddressListQuery,
    response: { 200: 'ReturnaddressListResponse' },
    detail: {
      tags: ['returnaddress'],
      description: 'Lists the return addresses of the Merchant Center account.',
      operationId: 'content.returnaddress.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/returnaddress', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ReturnaddressModel.contentReturnaddressInsertParams,
    query: ReturnaddressModel.contentReturnaddressInsertQuery,
    body: 'ReturnAddress',
    response: { 200: 'ReturnAddress' },
    detail: {
      tags: ['returnaddress'],
      description: 'Inserts a return address for the Merchant Center account.',
      operationId: 'content.returnaddress.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/returnaddress/:returnAddressId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReturnaddressModel.contentReturnaddressGetParams,
    query: ReturnaddressModel.contentReturnaddressGetQuery,
    response: { 200: 'ReturnAddress' },
    detail: {
      tags: ['returnaddress'],
      description: 'Gets a return address of the Merchant Center account.',
      operationId: 'content.returnaddress.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .delete('/:cssGroupId/returnaddress/:returnAddressId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReturnaddressModel.contentReturnaddressDeleteParams,
    query: ReturnaddressModel.contentReturnaddressDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['returnaddress'],
      description: 'Deletes a return address for the given Merchant Center account.',
      operationId: 'content.returnaddress.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
