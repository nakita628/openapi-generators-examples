import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountAddressSchema,
  AccountAdwordsLinkSchema,
  AccountBusinessInformationSchema,
  AccountCustomerServiceSchema,
  AccountGoogleMyBusinessLinkSchema,
  AccountIdentifierSchema,
  AccountUserSchema,
  AccountYouTubeChannelLinkSchema,
  AccountsAuthInfoResponseSchema,
  AccountsClaimWebsiteResponseSchema,
  AccountsCustomBatchRequestSchema,
  AccountsCustomBatchRequestEntrySchema,
  AccountsCustomBatchRequestEntryLinkRequestSchema,
  AccountsCustomBatchResponseSchema,
  AccountsCustomBatchResponseEntrySchema,
  AccountsLinkRequestSchema,
  AccountsLinkResponseSchema,
  AccountsListResponseSchema,
  ErrorSchema,
  ErrorsSchema,
} from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({
    Account: AccountSchema,
    AccountAddress: AccountAddressSchema,
    AccountAdwordsLink: AccountAdwordsLinkSchema,
    AccountBusinessInformation: AccountBusinessInformationSchema,
    AccountCustomerService: AccountCustomerServiceSchema,
    AccountGoogleMyBusinessLink: AccountGoogleMyBusinessLinkSchema,
    AccountIdentifier: AccountIdentifierSchema,
    AccountUser: AccountUserSchema,
    AccountYouTubeChannelLink: AccountYouTubeChannelLinkSchema,
    AccountsAuthInfoResponse: AccountsAuthInfoResponseSchema,
    AccountsClaimWebsiteResponse: AccountsClaimWebsiteResponseSchema,
    AccountsCustomBatchRequest: AccountsCustomBatchRequestSchema,
    AccountsCustomBatchRequestEntry: AccountsCustomBatchRequestEntrySchema,
    AccountsCustomBatchRequestEntryLinkRequest: AccountsCustomBatchRequestEntryLinkRequestSchema,
    AccountsCustomBatchResponse: AccountsCustomBatchResponseSchema,
    AccountsCustomBatchResponseEntry: AccountsCustomBatchResponseEntrySchema,
    AccountsLinkRequest: AccountsLinkRequestSchema,
    AccountsLinkResponse: AccountsLinkResponseSchema,
    AccountsListResponse: AccountsListResponseSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
  })
  .get('/accounts/authinfo', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountsModel.contentAccountsAuthinfoQuery,
    response: { 200: 'AccountsAuthInfoResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Returns information about the authenticated user.',
      operationId: 'content.accounts.authinfo',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/accounts/batch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AccountsModel.contentAccountsCustombatchQuery,
    body: 'AccountsCustomBatchRequest',
    response: { 200: 'AccountsCustomBatchResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Retrieves, inserts, updates, and deletes multiple Merchant Center (sub-)accounts in a single request.',
      operationId: 'content.accounts.custombatch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:merchantId/accounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.contentAccountsListParams,
    query: AccountsModel.contentAccountsListQuery,
    response: { 200: 'AccountsListResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists the sub-accounts in your Merchant Center account.',
      operationId: 'content.accounts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:merchantId/accounts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.contentAccountsInsertParams,
    query: AccountsModel.contentAccountsInsertQuery,
    body: 'Account',
    response: { 200: 'Account' },
    detail: {
      tags: ['accounts'],
      description: 'Creates a Merchant Center sub-account.',
      operationId: 'content.accounts.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:merchantId/accounts/:accountId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.contentAccountsGetParams,
    query: AccountsModel.contentAccountsGetQuery,
    response: { 200: 'Account' },
    detail: {
      tags: ['accounts'],
      description: 'Retrieves a Merchant Center account.',
      operationId: 'content.accounts.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .put('/:merchantId/accounts/:accountId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.contentAccountsUpdateParams,
    query: AccountsModel.contentAccountsUpdateQuery,
    body: 'Account',
    response: { 200: 'Account' },
    detail: {
      tags: ['accounts'],
      description:
        'Updates a Merchant Center account. Any fields that are not provided are deleted from the resource.',
      operationId: 'content.accounts.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .delete('/:merchantId/accounts/:accountId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.contentAccountsDeleteParams,
    query: AccountsModel.contentAccountsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      description: 'Deletes a Merchant Center sub-account.',
      operationId: 'content.accounts.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:merchantId/accounts/:accountId/claimwebsite', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.contentAccountsClaimwebsiteParams,
    query: AccountsModel.contentAccountsClaimwebsiteQuery,
    response: { 200: 'AccountsClaimWebsiteResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Claims the website of a Merchant Center sub-account.',
      operationId: 'content.accounts.claimwebsite',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:merchantId/accounts/:accountId/link', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.contentAccountsLinkParams,
    query: AccountsModel.contentAccountsLinkQuery,
    body: 'AccountsLinkRequest',
    response: { 200: 'AccountsLinkResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Performs an action on a link between two Merchant Center accounts, namely accountId and linkedAccountId.',
      operationId: 'content.accounts.link',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
