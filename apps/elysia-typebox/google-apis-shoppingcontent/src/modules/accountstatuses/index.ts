import { Elysia } from 'elysia'
import {
  AccountStatusSchema,
  AccountStatusAccountLevelIssueSchema,
  AccountStatusDataQualityIssueSchema,
  AccountStatusExampleItemSchema,
  AccountStatusItemLevelIssueSchema,
  AccountStatusProductsSchema,
  AccountStatusStatisticsSchema,
  AccountstatusesCustomBatchRequestSchema,
  AccountstatusesCustomBatchRequestEntrySchema,
  AccountstatusesCustomBatchResponseSchema,
  AccountstatusesCustomBatchResponseEntrySchema,
  AccountstatusesListResponseSchema,
  ErrorSchema,
  ErrorsSchema,
} from '../../components/schemas'
import { AccountstatusesModel } from './model'

export const accountstatuses = new Elysia()
  .model({
    AccountStatus: AccountStatusSchema,
    AccountStatusAccountLevelIssue: AccountStatusAccountLevelIssueSchema,
    AccountStatusDataQualityIssue: AccountStatusDataQualityIssueSchema,
    AccountStatusExampleItem: AccountStatusExampleItemSchema,
    AccountStatusItemLevelIssue: AccountStatusItemLevelIssueSchema,
    AccountStatusProducts: AccountStatusProductsSchema,
    AccountStatusStatistics: AccountStatusStatisticsSchema,
    AccountstatusesCustomBatchRequest: AccountstatusesCustomBatchRequestSchema,
    AccountstatusesCustomBatchRequestEntry: AccountstatusesCustomBatchRequestEntrySchema,
    AccountstatusesCustomBatchResponse: AccountstatusesCustomBatchResponseSchema,
    AccountstatusesCustomBatchResponseEntry: AccountstatusesCustomBatchResponseEntrySchema,
    AccountstatusesListResponse: AccountstatusesListResponseSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
  })
  .post('/accountstatuses/batch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AccountstatusesModel.contentAccountstatusesCustombatchQuery,
    body: 'AccountstatusesCustomBatchRequest',
    response: { 200: 'AccountstatusesCustomBatchResponse' },
    detail: {
      tags: ['accountstatuses'],
      description: 'Retrieves multiple Merchant Center account statuses in a single request.',
      operationId: 'content.accountstatuses.custombatch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:merchantId/accountstatuses', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountstatusesModel.contentAccountstatusesListParams,
    query: AccountstatusesModel.contentAccountstatusesListQuery,
    response: { 200: 'AccountstatusesListResponse' },
    detail: {
      tags: ['accountstatuses'],
      description: 'Lists the statuses of the sub-accounts in your Merchant Center account.',
      operationId: 'content.accountstatuses.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:merchantId/accountstatuses/:accountId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountstatusesModel.contentAccountstatusesGetParams,
    query: AccountstatusesModel.contentAccountstatusesGetQuery,
    response: { 200: 'AccountStatus' },
    detail: {
      tags: ['accountstatuses'],
      description:
        'Retrieves the status of a Merchant Center account. No itemLevelIssues are returned for multi-client accounts.',
      operationId: 'content.accountstatuses.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
