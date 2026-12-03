import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  GmbAccountsSchema,
  GmbAccountsGmbAccountSchema,
  LiaAboutPageSettingsSchema,
  LiaCountrySettingsSchema,
  LiaInventorySettingsSchema,
  LiaOnDisplayToOrderSettingsSchema,
  LiaPosDataProviderSchema,
  LiaSettingsSchema,
  LiasettingsCustomBatchRequestSchema,
  LiasettingsCustomBatchRequestEntrySchema,
  LiasettingsCustomBatchResponseSchema,
  LiasettingsCustomBatchResponseEntrySchema,
  LiasettingsGetAccessibleGmbAccountsResponseSchema,
  LiasettingsListPosDataProvidersResponseSchema,
  LiasettingsListResponseSchema,
  LiasettingsRequestGmbAccessResponseSchema,
  LiasettingsRequestInventoryVerificationResponseSchema,
  LiasettingsSetInventoryVerificationContactResponseSchema,
  LiasettingsSetPosDataProviderResponseSchema,
  PosDataProvidersSchema,
  PosDataProvidersPosDataProviderSchema,
} from '../../components/schemas'
import { LiasettingsModel } from './model'

export const liasettings = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    GmbAccounts: GmbAccountsSchema,
    GmbAccountsGmbAccount: GmbAccountsGmbAccountSchema,
    LiaAboutPageSettings: LiaAboutPageSettingsSchema,
    LiaCountrySettings: LiaCountrySettingsSchema,
    LiaInventorySettings: LiaInventorySettingsSchema,
    LiaOnDisplayToOrderSettings: LiaOnDisplayToOrderSettingsSchema,
    LiaPosDataProvider: LiaPosDataProviderSchema,
    LiaSettings: LiaSettingsSchema,
    LiasettingsCustomBatchRequest: LiasettingsCustomBatchRequestSchema,
    LiasettingsCustomBatchRequestEntry: LiasettingsCustomBatchRequestEntrySchema,
    LiasettingsCustomBatchResponse: LiasettingsCustomBatchResponseSchema,
    LiasettingsCustomBatchResponseEntry: LiasettingsCustomBatchResponseEntrySchema,
    LiasettingsGetAccessibleGmbAccountsResponse: LiasettingsGetAccessibleGmbAccountsResponseSchema,
    LiasettingsListPosDataProvidersResponse: LiasettingsListPosDataProvidersResponseSchema,
    LiasettingsListResponse: LiasettingsListResponseSchema,
    LiasettingsRequestGmbAccessResponse: LiasettingsRequestGmbAccessResponseSchema,
    LiasettingsRequestInventoryVerificationResponse:
      LiasettingsRequestInventoryVerificationResponseSchema,
    LiasettingsSetInventoryVerificationContactResponse:
      LiasettingsSetInventoryVerificationContactResponseSchema,
    LiasettingsSetPosDataProviderResponse: LiasettingsSetPosDataProviderResponseSchema,
    PosDataProviders: PosDataProvidersSchema,
    PosDataProvidersPosDataProvider: PosDataProvidersPosDataProviderSchema,
  })
  .post('/liasettings/batch', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: LiasettingsModel.contentLiasettingsCustombatchQuery,
    body: 'LiasettingsCustomBatchRequest',
    response: { 200: 'LiasettingsCustomBatchResponse' },
    detail: {
      tags: ['liasettings'],
      description:
        'Retrieves and/or updates the LIA settings of multiple accounts in a single request.',
      operationId: 'content.liasettings.custombatch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/liasettings/posdataproviders', ({ query }) => { throw new Error('Not implemented') }, {
    query: LiasettingsModel.contentLiasettingsListposdataprovidersQuery,
    response: { 200: 'LiasettingsListPosDataProvidersResponse' },
    detail: {
      tags: ['liasettings'],
      description:
        'Retrieves the list of POS data providers that have active settings for the all eiligible countries.',
      operationId: 'content.liasettings.listposdataproviders',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:merchantId/liasettings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LiasettingsModel.contentLiasettingsListParams,
    query: LiasettingsModel.contentLiasettingsListQuery,
    response: { 200: 'LiasettingsListResponse' },
    detail: {
      tags: ['liasettings'],
      description: 'Lists the LIA settings of the sub-accounts in your Merchant Center account.',
      operationId: 'content.liasettings.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:merchantId/liasettings/:accountId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LiasettingsModel.contentLiasettingsGetParams,
    query: LiasettingsModel.contentLiasettingsGetQuery,
    response: { 200: 'LiaSettings' },
    detail: {
      tags: ['liasettings'],
      description: 'Retrieves the LIA settings of the account.',
      operationId: 'content.liasettings.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .put('/:merchantId/liasettings/:accountId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: LiasettingsModel.contentLiasettingsUpdateParams,
    query: LiasettingsModel.contentLiasettingsUpdateQuery,
    body: 'LiaSettings',
    response: { 200: 'LiaSettings' },
    detail: {
      tags: ['liasettings'],
      description:
        'Updates the LIA settings of the account. Any fields that are not provided are deleted from the resource.',
      operationId: 'content.liasettings.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:merchantId/liasettings/:accountId/accessiblegmbaccounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LiasettingsModel.contentLiasettingsGetaccessiblegmbaccountsParams,
    query: LiasettingsModel.contentLiasettingsGetaccessiblegmbaccountsQuery,
    response: { 200: 'LiasettingsGetAccessibleGmbAccountsResponse' },
    detail: {
      tags: ['liasettings'],
      description: 'Retrieves the list of accessible Google My Business accounts.',
      operationId: 'content.liasettings.getaccessiblegmbaccounts',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:merchantId/liasettings/:accountId/requestgmbaccess', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LiasettingsModel.contentLiasettingsRequestgmbaccessParams,
    query: LiasettingsModel.contentLiasettingsRequestgmbaccessQuery,
    response: { 200: 'LiasettingsRequestGmbAccessResponse' },
    detail: {
      tags: ['liasettings'],
      description: 'Requests access to a specified Google My Business account.',
      operationId: 'content.liasettings.requestgmbaccess',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post(
    '/:merchantId/liasettings/:accountId/requestinventoryverification/:country',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: LiasettingsModel.contentLiasettingsRequestinventoryverificationParams,
      query: LiasettingsModel.contentLiasettingsRequestinventoryverificationQuery,
      response: { 200: 'LiasettingsRequestInventoryVerificationResponse' },
      detail: {
        tags: ['liasettings'],
        description: 'Requests inventory validation for the specified country.',
        operationId: 'content.liasettings.requestinventoryverification',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/content'],
            Oauth2c: ['https://www.googleapis.com/auth/content'],
          },
        ],
      },
    },
  )
  .post(
    '/:merchantId/liasettings/:accountId/setinventoryverificationcontact',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: LiasettingsModel.contentLiasettingsSetinventoryverificationcontactParams,
      query: LiasettingsModel.contentLiasettingsSetinventoryverificationcontactQuery,
      response: { 200: 'LiasettingsSetInventoryVerificationContactResponse' },
      detail: {
        tags: ['liasettings'],
        description: 'Sets the inventory verification contract for the specified country.',
        operationId: 'content.liasettings.setinventoryverificationcontact',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/content'],
            Oauth2c: ['https://www.googleapis.com/auth/content'],
          },
        ],
      },
    },
  )
  .post('/:merchantId/liasettings/:accountId/setposdataprovider', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LiasettingsModel.contentLiasettingsSetposdataproviderParams,
    query: LiasettingsModel.contentLiasettingsSetposdataproviderQuery,
    response: { 200: 'LiasettingsSetPosDataProviderResponse' },
    detail: {
      tags: ['liasettings'],
      description: 'Sets the POS data provider for the specified country.',
      operationId: 'content.liasettings.setposdataprovider',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
