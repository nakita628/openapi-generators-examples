import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  PriceSchema,
  ReturnPolicySchema,
  ReturnPolicyPolicySchema,
  ReturnPolicySeasonalOverrideSchema,
  ReturnpolicyCustomBatchRequestSchema,
  ReturnpolicyCustomBatchRequestEntrySchema,
  ReturnpolicyCustomBatchResponseSchema,
  ReturnpolicyCustomBatchResponseEntrySchema,
  ReturnpolicyListResponseSchema,
} from '../../components/schemas'
import { ReturnpolicyModel } from './model'

export const returnpolicy = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    Price: PriceSchema,
    ReturnPolicy: ReturnPolicySchema,
    ReturnPolicyPolicy: ReturnPolicyPolicySchema,
    ReturnPolicySeasonalOverride: ReturnPolicySeasonalOverrideSchema,
    ReturnpolicyCustomBatchRequest: ReturnpolicyCustomBatchRequestSchema,
    ReturnpolicyCustomBatchRequestEntry: ReturnpolicyCustomBatchRequestEntrySchema,
    ReturnpolicyCustomBatchResponse: ReturnpolicyCustomBatchResponseSchema,
    ReturnpolicyCustomBatchResponseEntry: ReturnpolicyCustomBatchResponseEntrySchema,
    ReturnpolicyListResponse: ReturnpolicyListResponseSchema,
  })
  .post('/returnpolicy/batch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ReturnpolicyModel.contentReturnpolicyCustombatchQuery,
    body: 'ReturnpolicyCustomBatchRequest',
    response: { 200: 'ReturnpolicyCustomBatchResponse' },
    detail: {
      tags: ['returnpolicy'],
      description: 'Batches multiple return policy related calls in a single request.',
      operationId: 'content.returnpolicy.custombatch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/returnpolicy', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReturnpolicyModel.contentReturnpolicyListParams,
    query: ReturnpolicyModel.contentReturnpolicyListQuery,
    response: { 200: 'ReturnpolicyListResponse' },
    detail: {
      tags: ['returnpolicy'],
      description: 'Lists the return policies of the Merchant Center account.',
      operationId: 'content.returnpolicy.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/returnpolicy', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ReturnpolicyModel.contentReturnpolicyInsertParams,
    query: ReturnpolicyModel.contentReturnpolicyInsertQuery,
    body: 'ReturnPolicy',
    response: { 200: 'ReturnPolicy' },
    detail: {
      tags: ['returnpolicy'],
      description: 'Inserts a return policy for the Merchant Center account.',
      operationId: 'content.returnpolicy.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/returnpolicy/:returnPolicyId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReturnpolicyModel.contentReturnpolicyGetParams,
    query: ReturnpolicyModel.contentReturnpolicyGetQuery,
    response: { 200: 'ReturnPolicy' },
    detail: {
      tags: ['returnpolicy'],
      description: 'Gets a return policy of the Merchant Center account.',
      operationId: 'content.returnpolicy.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .delete('/:cssGroupId/returnpolicy/:returnPolicyId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ReturnpolicyModel.contentReturnpolicyDeleteParams,
    query: ReturnpolicyModel.contentReturnpolicyDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['returnpolicy'],
      description: 'Deletes a return policy for the given Merchant Center account.',
      operationId: 'content.returnpolicy.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
