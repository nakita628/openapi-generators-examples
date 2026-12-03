import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountAddressSchema,
  AccountAdsLinkSchema,
  AccountAutomaticImprovementsSchema,
  AccountBusinessInformationSchema,
  AccountConversionSettingsSchema,
  AccountCredentialsSchema,
  AccountCustomerServiceSchema,
  AccountGoogleMyBusinessLinkSchema,
  AccountIdentifierSchema,
  AccountImageImprovementsSchema,
  AccountImageImprovementsSettingsSchema,
  AccountItemUpdatesSchema,
  AccountItemUpdatesSettingsSchema,
  AccountLabelSchema,
  AccountReturnCarrierSchema,
  AccountShippingImprovementsSchema,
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
  AccountsListLinksResponseSchema,
  AccountsListResponseSchema,
  AccountsUpdateLabelsRequestSchema,
  AccountsUpdateLabelsResponseSchema,
  ECommercePlatformLinkInfoSchema,
  ErrorSchema,
  ErrorsSchema,
  LinkServiceSchema,
  LinkedAccountSchema,
  ListAccountLabelsResponseSchema,
  ListAccountReturnCarrierResponseSchema,
  PaymentServiceProviderLinkInfoSchema,
  RequestPhoneVerificationRequestSchema,
  RequestPhoneVerificationResponseSchema,
  VerifyPhoneNumberRequestSchema,
  VerifyPhoneNumberResponseSchema,
} from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({
    Account: AccountSchema,
    AccountAddress: AccountAddressSchema,
    AccountAdsLink: AccountAdsLinkSchema,
    AccountAutomaticImprovements: AccountAutomaticImprovementsSchema,
    AccountBusinessInformation: AccountBusinessInformationSchema,
    AccountConversionSettings: AccountConversionSettingsSchema,
    AccountCredentials: AccountCredentialsSchema,
    AccountCustomerService: AccountCustomerServiceSchema,
    AccountGoogleMyBusinessLink: AccountGoogleMyBusinessLinkSchema,
    AccountIdentifier: AccountIdentifierSchema,
    AccountImageImprovements: AccountImageImprovementsSchema,
    AccountImageImprovementsSettings: AccountImageImprovementsSettingsSchema,
    AccountItemUpdates: AccountItemUpdatesSchema,
    AccountItemUpdatesSettings: AccountItemUpdatesSettingsSchema,
    AccountLabel: AccountLabelSchema,
    AccountReturnCarrier: AccountReturnCarrierSchema,
    AccountShippingImprovements: AccountShippingImprovementsSchema,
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
    AccountsListLinksResponse: AccountsListLinksResponseSchema,
    AccountsListResponse: AccountsListResponseSchema,
    AccountsUpdateLabelsRequest: AccountsUpdateLabelsRequestSchema,
    AccountsUpdateLabelsResponse: AccountsUpdateLabelsResponseSchema,
    ECommercePlatformLinkInfo: ECommercePlatformLinkInfoSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    LinkService: LinkServiceSchema,
    LinkedAccount: LinkedAccountSchema,
    ListAccountLabelsResponse: ListAccountLabelsResponseSchema,
    ListAccountReturnCarrierResponse: ListAccountReturnCarrierResponseSchema,
    PaymentServiceProviderLinkInfo: PaymentServiceProviderLinkInfoSchema,
    RequestPhoneVerificationRequest: RequestPhoneVerificationRequestSchema,
    RequestPhoneVerificationResponse: RequestPhoneVerificationResponseSchema,
    VerifyPhoneNumberRequest: VerifyPhoneNumberRequestSchema,
    VerifyPhoneNumberResponse: VerifyPhoneNumberResponseSchema,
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
  .post('/accounts/:accountId/credentials', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.contentAccountsCredentialsCreateParams,
    query: AccountsModel.contentAccountsCredentialsCreateQuery,
    body: 'AccountCredentials',
    response: { 200: 'AccountCredentials' },
    detail: {
      tags: ['accounts'],
      description:
        'Uploads credentials for the Merchant Center account. If credentials already exist for this Merchant Center account and purpose, this method updates them.',
      operationId: 'content.accounts.credentials.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/accounts/:accountId/labels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.contentAccountsLabelsListParams,
    query: AccountsModel.contentAccountsLabelsListQuery,
    response: { 200: 'ListAccountLabelsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists the labels assigned to an account.',
      operationId: 'content.accounts.labels.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/accounts/:accountId/labels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.contentAccountsLabelsCreateParams,
    query: AccountsModel.contentAccountsLabelsCreateQuery,
    body: 'AccountLabel',
    response: { 200: 'AccountLabel' },
    detail: {
      tags: ['accounts'],
      description: 'Creates a new label, not assigned to any account.',
      operationId: 'content.accounts.labels.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .delete('/accounts/:accountId/labels/:labelId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.contentAccountsLabelsDeleteParams,
    query: AccountsModel.contentAccountsLabelsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      description: 'Deletes a label and removes it from all accounts to which it was assigned.',
      operationId: 'content.accounts.labels.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .patch('/accounts/:accountId/labels/:labelId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.contentAccountsLabelsPatchParams,
    query: AccountsModel.contentAccountsLabelsPatchQuery,
    body: 'AccountLabel',
    response: { 200: 'AccountLabel' },
    detail: {
      tags: ['accounts'],
      description: 'Updates a label.',
      operationId: 'content.accounts.labels.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/accounts/:accountId/returncarrier', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.contentAccountsReturncarrierListParams,
    query: AccountsModel.contentAccountsReturncarrierListQuery,
    response: { 200: 'ListAccountReturnCarrierResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Lists available return carriers in the merchant account.',
      operationId: 'content.accounts.returncarrier.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/accounts/:accountId/returncarrier', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.contentAccountsReturncarrierCreateParams,
    query: AccountsModel.contentAccountsReturncarrierCreateQuery,
    body: 'AccountReturnCarrier',
    response: { 200: 'AccountReturnCarrier' },
    detail: {
      tags: ['accounts'],
      description: 'Links return carrier to a merchant account.',
      operationId: 'content.accounts.returncarrier.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .delete('/accounts/:accountId/returncarrier/:carrierAccountId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.contentAccountsReturncarrierDeleteParams,
    query: AccountsModel.contentAccountsReturncarrierDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      description: 'Delete a return carrier in the merchant account.',
      operationId: 'content.accounts.returncarrier.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .patch('/accounts/:accountId/returncarrier/:carrierAccountId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.contentAccountsReturncarrierPatchParams,
    query: AccountsModel.contentAccountsReturncarrierPatchQuery,
    body: 'AccountReturnCarrier',
    response: { 200: 'AccountReturnCarrier' },
    detail: {
      tags: ['accounts'],
      description: 'Updates a return carrier in the merchant account.',
      operationId: 'content.accounts.returncarrier.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/accounts', ({ params, query }) => { throw new Error('Not implemented') }, {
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
  .post('/:cssGroupId/accounts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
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
  .get('/:cssGroupId/accounts/:accountId', ({ params, query }) => { throw new Error('Not implemented') }, {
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
  .put('/:cssGroupId/accounts/:accountId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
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
  .delete('/:cssGroupId/accounts/:accountId', ({ params, query }) => { throw new Error('Not implemented') }, {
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
  .post('/:cssGroupId/accounts/:accountId/claimwebsite', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.contentAccountsClaimwebsiteParams,
    query: AccountsModel.contentAccountsClaimwebsiteQuery,
    response: { 200: 'AccountsClaimWebsiteResponse' },
    detail: {
      tags: ['accounts'],
      description:
        "Claims the website of a Merchant Center sub-account. Merchant accounts with approved third-party CSSs aren't required to claim a website.",
      operationId: 'content.accounts.claimwebsite',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/accounts/:accountId/link', ({ params, query, body }) => { throw new Error('Not implemented') }, {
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
  .get('/:cssGroupId/accounts/:accountId/listlinks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.contentAccountsListlinksParams,
    query: AccountsModel.contentAccountsListlinksQuery,
    response: { 200: 'AccountsListLinksResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Returns the list of accounts linked to your Merchant Center account.',
      operationId: 'content.accounts.listlinks',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post(
    '/:cssGroupId/accounts/:accountId/requestphoneverification',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AccountsModel.contentAccountsRequestphoneverificationParams,
      query: AccountsModel.contentAccountsRequestphoneverificationQuery,
      body: 'RequestPhoneVerificationRequest',
      response: { 200: 'RequestPhoneVerificationResponse' },
      detail: {
        tags: ['accounts'],
        description: 'Request verification code to start phone verification.',
        operationId: 'content.accounts.requestphoneverification',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/content'],
            Oauth2c: ['https://www.googleapis.com/auth/content'],
          },
        ],
      },
    },
  )
  .post('/:cssGroupId/accounts/:accountId/updatelabels', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.contentAccountsUpdatelabelsParams,
    query: AccountsModel.contentAccountsUpdatelabelsQuery,
    body: 'AccountsUpdateLabelsRequest',
    response: { 200: 'AccountsUpdateLabelsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'Updates labels that are assigned to the Merchant Center account by CSS user.',
      operationId: 'content.accounts.updatelabels',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/accounts/:accountId/verifyphonenumber', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.contentAccountsVerifyphonenumberParams,
    query: AccountsModel.contentAccountsVerifyphonenumberQuery,
    body: 'VerifyPhoneNumberRequest',
    response: { 200: 'VerifyPhoneNumberResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Validates verification code to verify phone number for the account. If successful this will overwrite the value of `accounts.businessinformation.phoneNumber`. Only verified phone number will replace an existing verified phone number.',
      operationId: 'content.accounts.verifyphonenumber',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
