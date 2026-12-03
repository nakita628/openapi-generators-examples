import { Elysia } from 'elysia'
import {
  AccountSchema,
  AccountsSchema,
  AdClientSchema,
  AdClientsSchema,
  AdCodeSchema,
  AdStyleSchema,
  AdUnitSchema,
  AdUnitsSchema,
  ReportSchema,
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
    Report: ReportSchema,
  })
  .get('/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountsModel.adsensehostAccountsListQuery,
    response: { 200: 'Accounts' },
    detail: {
      tags: ['accounts'],
      description: 'List hosted accounts associated with this AdSense account by ad client id.',
      operationId: 'adsensehost.accounts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
  .get('/accounts/:accountId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsensehostAccountsGetParams,
    query: AccountsModel.adsensehostAccountsGetQuery,
    response: { 200: 'Account' },
    detail: {
      tags: ['accounts'],
      description: 'Get information about the selected associated AdSense account.',
      operationId: 'adsensehost.accounts.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
  .get('/accounts/:accountId/adclients', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsensehostAccountsAdclientsListParams,
    query: AccountsModel.adsensehostAccountsAdclientsListQuery,
    response: { 200: 'AdClients' },
    detail: {
      tags: ['accounts'],
      description: 'List all hosted ad clients in the specified hosted account.',
      operationId: 'adsensehost.accounts.adclients.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
  .get('/accounts/:accountId/adclients/:adClientId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsensehostAccountsAdclientsGetParams,
    query: AccountsModel.adsensehostAccountsAdclientsGetQuery,
    response: { 200: 'AdClient' },
    detail: {
      tags: ['accounts'],
      description:
        "Get information about one of the ad clients in the specified publisher's AdSense account.",
      operationId: 'adsensehost.accounts.adclients.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
  .get('/accounts/:accountId/adclients/:adClientId/adunits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsensehostAccountsAdunitsListParams,
    query: AccountsModel.adsensehostAccountsAdunitsListQuery,
    response: { 200: 'AdUnits' },
    detail: {
      tags: ['accounts'],
      description: "List all ad units in the specified publisher's AdSense account.",
      operationId: 'adsensehost.accounts.adunits.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
  .put('/accounts/:accountId/adclients/:adClientId/adunits', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsensehostAccountsAdunitsUpdateParams,
    query: AccountsModel.adsensehostAccountsAdunitsUpdateQuery,
    body: 'AdUnit',
    response: { 200: 'AdUnit' },
    detail: {
      tags: ['accounts'],
      description: 'Update the supplied ad unit in the specified publisher AdSense account.',
      operationId: 'adsensehost.accounts.adunits.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
  .post('/accounts/:accountId/adclients/:adClientId/adunits', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsensehostAccountsAdunitsInsertParams,
    query: AccountsModel.adsensehostAccountsAdunitsInsertQuery,
    body: 'AdUnit',
    response: { 200: 'AdUnit' },
    detail: {
      tags: ['accounts'],
      description: 'Insert the supplied ad unit into the specified publisher AdSense account.',
      operationId: 'adsensehost.accounts.adunits.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
  .patch('/accounts/:accountId/adclients/:adClientId/adunits', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsensehostAccountsAdunitsPatchParams,
    query: AccountsModel.adsensehostAccountsAdunitsPatchQuery,
    body: 'AdUnit',
    response: { 200: 'AdUnit' },
    detail: {
      tags: ['accounts'],
      description:
        'Update the supplied ad unit in the specified publisher AdSense account. This method supports patch semantics.',
      operationId: 'adsensehost.accounts.adunits.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
  .get('/accounts/:accountId/adclients/:adClientId/adunits/:adUnitId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsensehostAccountsAdunitsGetParams,
    query: AccountsModel.adsensehostAccountsAdunitsGetQuery,
    response: { 200: 'AdUnit' },
    detail: {
      tags: ['accounts'],
      description: 'Get the specified host ad unit in this AdSense account.',
      operationId: 'adsensehost.accounts.adunits.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
  .delete(
    '/accounts/:accountId/adclients/:adClientId/adunits/:adUnitId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AccountsModel.adsensehostAccountsAdunitsDeleteParams,
      query: AccountsModel.adsensehostAccountsAdunitsDeleteQuery,
      response: { 200: 'AdUnit' },
      detail: {
        tags: ['accounts'],
        description: 'Delete the specified ad unit from the specified publisher AdSense account.',
        operationId: 'adsensehost.accounts.adunits.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
            Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
          },
        ],
      },
    },
  )
  .get(
    '/accounts/:accountId/adclients/:adClientId/adunits/:adUnitId/adcode',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AccountsModel.adsensehostAccountsAdunitsGetAdCodeParams,
      query: AccountsModel.adsensehostAccountsAdunitsGetAdCodeQuery,
      response: { 200: 'AdCode' },
      detail: {
        tags: ['accounts'],
        description:
          'Get ad code for the specified ad unit, attaching the specified host custom channels.',
        operationId: 'adsensehost.accounts.adunits.getAdCode',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
            Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
          },
        ],
      },
    },
  )
  .get('/accounts/:accountId/reports', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.adsensehostAccountsReportsGenerateParams,
    query: AccountsModel.adsensehostAccountsReportsGenerateQuery,
    response: { 200: 'Report' },
    detail: {
      tags: ['accounts'],
      description:
        'Generate an AdSense report based on the report request sent in the query parameters. Returns the result as JSON; to retrieve output in CSV format specify "alt=csv" as a query parameter.',
      operationId: 'adsensehost.accounts.reports.generate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsensehost'],
          Oauth2c: ['https://www.googleapis.com/auth/adsensehost'],
        },
      ],
    },
  })
