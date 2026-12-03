import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountsSchema,
  AdClientSchema,
  AdClientsSchema,
  AdCodeSchema,
  AdStyleSchema,
  AdUnitSchema,
  AdUnitsSchema,
  AdsenseReportsGenerateResponseSchema,
  AlertSchema,
  AlertsSchema,
  CustomChannelSchema,
  CustomChannelsSchema,
  PaymentSchema,
  PaymentsSchema,
  SavedAdStyleSchema,
  SavedAdStylesSchema,
  SavedReportSchema,
  SavedReportsSchema,
  UrlChannelSchema,
  UrlChannelsSchema,
} from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({
    Account: AccountSchema,
    Accounts: AccountsSchema,
    AdClient: AdClientSchema,
    AdClients: AdClientsSchema,
    AdCode: AdCodeSchema,
    AdStyle: AdStyleSchema,
    AdUnit: AdUnitSchema,
    AdUnits: AdUnitsSchema,
    AdsenseReportsGenerateResponse: AdsenseReportsGenerateResponseSchema,
    Alert: AlertSchema,
    Alerts: AlertsSchema,
    CustomChannel: CustomChannelSchema,
    CustomChannels: CustomChannelsSchema,
    Payment: PaymentSchema,
    Payments: PaymentsSchema,
    SavedAdStyle: SavedAdStyleSchema,
    SavedAdStyles: SavedAdStylesSchema,
    SavedReport: SavedReportSchema,
    SavedReports: SavedReportsSchema,
    UrlChannel: UrlChannelSchema,
    UrlChannels: UrlChannelsSchema,
  })
  .get('/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountsModel.adsenseAccountsListQuery,
    response: { 200: 'Accounts' },
    detail: {
      tags: ['accounts'],
      description: 'List all accounts available to this AdSense account.',
      operationId: 'adsense.accounts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get('/accounts/:accountId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsenseAccountsGetParams,
    query: AccountsModel.adsenseAccountsGetQuery,
    response: { 200: 'Account' },
    detail: {
      tags: ['accounts'],
      description: 'Get information about the selected AdSense account.',
      operationId: 'adsense.accounts.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get('/accounts/:accountId/adclients', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsenseAccountsAdclientsListParams,
    query: AccountsModel.adsenseAccountsAdclientsListQuery,
    response: { 200: 'AdClients' },
    detail: {
      tags: ['accounts'],
      description: 'List all ad clients in the specified account.',
      operationId: 'adsense.accounts.adclients.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get('/accounts/:accountId/adclients/:adClientId/adcode', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsenseAccountsAdclientsGetAdCodeParams,
    query: AccountsModel.adsenseAccountsAdclientsGetAdCodeQuery,
    response: { 200: 'AdCode' },
    detail: {
      tags: ['accounts'],
      description: 'Get Auto ad code for a given ad client.',
      operationId: 'adsense.accounts.adclients.getAdCode',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get('/accounts/:accountId/adclients/:adClientId/adunits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsenseAccountsAdunitsListParams,
    query: AccountsModel.adsenseAccountsAdunitsListQuery,
    response: { 200: 'AdUnits' },
    detail: {
      tags: ['accounts'],
      description: 'List all ad units in the specified ad client for the specified account.',
      operationId: 'adsense.accounts.adunits.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get('/accounts/:accountId/adclients/:adClientId/adunits/:adUnitId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsenseAccountsAdunitsGetParams,
    query: AccountsModel.adsenseAccountsAdunitsGetQuery,
    response: { 200: 'AdUnit' },
    detail: {
      tags: ['accounts'],
      description:
        'Gets the specified ad unit in the specified ad client for the specified account.',
      operationId: 'adsense.accounts.adunits.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get(
    '/accounts/:accountId/adclients/:adClientId/adunits/:adUnitId/adcode',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AccountsModel.adsenseAccountsAdunitsGetAdCodeParams,
      query: AccountsModel.adsenseAccountsAdunitsGetAdCodeQuery,
      response: { 200: 'AdCode' },
      detail: {
        tags: ['accounts'],
        description: 'Get ad code for the specified ad unit.',
        operationId: 'adsense.accounts.adunits.getAdCode',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/adsense'],
            Oauth2c: ['https://www.googleapis.com/auth/adsense'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
          },
        ],
      },
    },
  )
  .get(
    '/accounts/:accountId/adclients/:adClientId/adunits/:adUnitId/customchannels',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AccountsModel.adsenseAccountsAdunitsCustomchannelsListParams,
      query: AccountsModel.adsenseAccountsAdunitsCustomchannelsListQuery,
      response: { 200: 'CustomChannels' },
      detail: {
        tags: ['accounts'],
        description: 'List all custom channels which the specified ad unit belongs to.',
        operationId: 'adsense.accounts.adunits.customchannels.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/adsense'],
            Oauth2c: ['https://www.googleapis.com/auth/adsense'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
          },
        ],
      },
    },
  )
  .get('/accounts/:accountId/adclients/:adClientId/customchannels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsenseAccountsCustomchannelsListParams,
    query: AccountsModel.adsenseAccountsCustomchannelsListQuery,
    response: { 200: 'CustomChannels' },
    detail: {
      tags: ['accounts'],
      description: 'List all custom channels in the specified ad client for the specified account.',
      operationId: 'adsense.accounts.customchannels.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get(
    '/accounts/:accountId/adclients/:adClientId/customchannels/:customChannelId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AccountsModel.adsenseAccountsCustomchannelsGetParams,
      query: AccountsModel.adsenseAccountsCustomchannelsGetQuery,
      response: { 200: 'CustomChannel' },
      detail: {
        tags: ['accounts'],
        description:
          'Get the specified custom channel from the specified ad client for the specified account.',
        operationId: 'adsense.accounts.customchannels.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/adsense'],
            Oauth2c: ['https://www.googleapis.com/auth/adsense'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
          },
        ],
      },
    },
  )
  .get(
    '/accounts/:accountId/adclients/:adClientId/customchannels/:customChannelId/adunits',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AccountsModel.adsenseAccountsCustomchannelsAdunitsListParams,
      query: AccountsModel.adsenseAccountsCustomchannelsAdunitsListQuery,
      response: { 200: 'AdUnits' },
      detail: {
        tags: ['accounts'],
        description: 'List all ad units in the specified custom channel.',
        operationId: 'adsense.accounts.customchannels.adunits.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/adsense'],
            Oauth2c: ['https://www.googleapis.com/auth/adsense'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
          },
        ],
      },
    },
  )
  .get('/accounts/:accountId/adclients/:adClientId/urlchannels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsenseAccountsUrlchannelsListParams,
    query: AccountsModel.adsenseAccountsUrlchannelsListQuery,
    response: { 200: 'UrlChannels' },
    detail: {
      tags: ['accounts'],
      description: 'List all URL channels in the specified ad client for the specified account.',
      operationId: 'adsense.accounts.urlchannels.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get('/accounts/:accountId/alerts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsenseAccountsAlertsListParams,
    query: AccountsModel.adsenseAccountsAlertsListQuery,
    response: { 200: 'Alerts' },
    detail: {
      tags: ['accounts'],
      description: 'List the alerts for the specified AdSense account.',
      operationId: 'adsense.accounts.alerts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .delete('/accounts/:accountId/alerts/:alertId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsenseAccountsAlertsDeleteParams,
    query: AccountsModel.adsenseAccountsAlertsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      description:
        'Dismiss (delete) the specified alert from the specified publisher AdSense account.',
      operationId: 'adsense.accounts.alerts.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
      ],
    },
  })
  .get('/accounts/:accountId/payments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsenseAccountsPaymentsListParams,
    query: AccountsModel.adsenseAccountsPaymentsListQuery,
    response: { 200: 'Payments' },
    detail: {
      tags: ['accounts'],
      description: 'List the payments for the specified AdSense account.',
      operationId: 'adsense.accounts.payments.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get('/accounts/:accountId/reports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsenseAccountsReportsGenerateParams,
    query: AccountsModel.adsenseAccountsReportsGenerateQuery,
    response: { 200: 'AdsenseReportsGenerateResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Generate an AdSense report based on the report request sent in the query parameters. Returns the result as JSON; to retrieve output in CSV format specify "alt=csv" as a query parameter.',
      operationId: 'adsense.accounts.reports.generate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get('/accounts/:accountId/reports/saved', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsenseAccountsReportsSavedListParams,
    query: AccountsModel.adsenseAccountsReportsSavedListQuery,
    response: { 200: 'SavedReports' },
    detail: {
      tags: ['accounts'],
      description: 'List all saved reports in the specified AdSense account.',
      operationId: 'adsense.accounts.reports.saved.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get('/accounts/:accountId/reports/:savedReportId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsenseAccountsReportsSavedGenerateParams,
    query: AccountsModel.adsenseAccountsReportsSavedGenerateQuery,
    response: { 200: 'AdsenseReportsGenerateResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Generate an AdSense report based on the saved report ID sent in the query parameters.',
      operationId: 'adsense.accounts.reports.saved.generate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get('/accounts/:accountId/savedadstyles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsenseAccountsSavedadstylesListParams,
    query: AccountsModel.adsenseAccountsSavedadstylesListQuery,
    response: { 200: 'SavedAdStyles' },
    detail: {
      tags: ['accounts'],
      description: 'List all saved ad styles in the specified account.',
      operationId: 'adsense.accounts.savedadstyles.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
  .get('/accounts/:accountId/savedadstyles/:savedAdStyleId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsenseAccountsSavedadstylesGetParams,
    query: AccountsModel.adsenseAccountsSavedadstylesGetQuery,
    response: { 200: 'SavedAdStyle' },
    detail: {
      tags: ['accounts'],
      description: 'List a specific saved ad style for the specified account.',
      operationId: 'adsense.accounts.savedadstyles.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
    },
  })
