import { Elysia } from 'elysia'
import {
  AccountTaxSchema,
  AccountTaxTaxRuleSchema,
  AccounttaxCustomBatchRequestSchema,
  AccounttaxCustomBatchRequestEntrySchema,
  AccounttaxCustomBatchResponseSchema,
  AccounttaxCustomBatchResponseEntrySchema,
  AccounttaxListResponseSchema,
  ErrorSchema,
  ErrorsSchema,
} from '../../components/schemas'
import { AccounttaxModel } from './model'

export const accounttax = new Elysia()
  .model({
    AccountTax: AccountTaxSchema,
    AccountTaxTaxRule: AccountTaxTaxRuleSchema,
    AccounttaxCustomBatchRequest: AccounttaxCustomBatchRequestSchema,
    AccounttaxCustomBatchRequestEntry: AccounttaxCustomBatchRequestEntrySchema,
    AccounttaxCustomBatchResponse: AccounttaxCustomBatchResponseSchema,
    AccounttaxCustomBatchResponseEntry: AccounttaxCustomBatchResponseEntrySchema,
    AccounttaxListResponse: AccounttaxListResponseSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
  })
  .post('/accounttax/batch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AccounttaxModel.contentAccounttaxCustombatchQuery,
    body: 'AccounttaxCustomBatchRequest',
    response: { 200: 'AccounttaxCustomBatchResponse' },
    detail: {
      tags: ['accounttax'],
      description: 'Retrieves and updates tax settings of multiple accounts in a single request.',
      operationId: 'content.accounttax.custombatch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/accounttax', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccounttaxModel.contentAccounttaxListParams,
    query: AccounttaxModel.contentAccounttaxListQuery,
    response: { 200: 'AccounttaxListResponse' },
    detail: {
      tags: ['accounttax'],
      description: 'Lists the tax settings of the sub-accounts in your Merchant Center account.',
      operationId: 'content.accounttax.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/accounttax/:accountId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccounttaxModel.contentAccounttaxGetParams,
    query: AccounttaxModel.contentAccounttaxGetQuery,
    response: { 200: 'AccountTax' },
    detail: {
      tags: ['accounttax'],
      description: 'Retrieves the tax settings of the account.',
      operationId: 'content.accounttax.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .put('/:cssGroupId/accounttax/:accountId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccounttaxModel.contentAccounttaxUpdateParams,
    query: AccounttaxModel.contentAccounttaxUpdateQuery,
    body: 'AccountTax',
    response: { 200: 'AccountTax' },
    detail: {
      tags: ['accounttax'],
      description:
        'Updates the tax settings of the account. Any fields that are not provided are deleted from the resource.',
      operationId: 'content.accounttax.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
