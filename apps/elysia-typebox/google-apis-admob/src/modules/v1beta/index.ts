import { Elysia } from 'elysia'
import {
  AdSourceSchema,
  AdUnitSchema,
  AppSchema,
  AppLinkedAppInfoSchema,
  AppManualAppInfoSchema,
  DateSchema,
  DateRangeSchema,
  GenerateMediationReportRequestSchema,
  GenerateMediationReportResponseSchema,
  GenerateNetworkReportRequestSchema,
  GenerateNetworkReportResponseSchema,
  ListAdSourcesResponseSchema,
  ListAdUnitsResponseSchema,
  ListAppsResponseSchema,
  ListPublisherAccountsResponseSchema,
  LocalizationSettingsSchema,
  MediationReportSpecSchema,
  MediationReportSpecDimensionFilterSchema,
  MediationReportSpecSortConditionSchema,
  NetworkReportSpecSchema,
  NetworkReportSpecDimensionFilterSchema,
  NetworkReportSpecSortConditionSchema,
  PublisherAccountSchema,
  ReportFooterSchema,
  ReportHeaderSchema,
  ReportRowSchema,
  ReportRowDimensionValueSchema,
  ReportRowMetricValueSchema,
  ReportWarningSchema,
  StringListSchema,
} from '../../components/schemas'
import { V1betaModel } from './model'

export const v1beta = new Elysia()
  .model({
    AdSource: AdSourceSchema,
    AdUnit: AdUnitSchema,
    App: AppSchema,
    AppLinkedAppInfo: AppLinkedAppInfoSchema,
    AppManualAppInfo: AppManualAppInfoSchema,
    Date: DateSchema,
    DateRange: DateRangeSchema,
    GenerateMediationReportRequest: GenerateMediationReportRequestSchema,
    GenerateMediationReportResponse: GenerateMediationReportResponseSchema,
    GenerateNetworkReportRequest: GenerateNetworkReportRequestSchema,
    GenerateNetworkReportResponse: GenerateNetworkReportResponseSchema,
    ListAdSourcesResponse: ListAdSourcesResponseSchema,
    ListAdUnitsResponse: ListAdUnitsResponseSchema,
    ListAppsResponse: ListAppsResponseSchema,
    ListPublisherAccountsResponse: ListPublisherAccountsResponseSchema,
    LocalizationSettings: LocalizationSettingsSchema,
    MediationReportSpec: MediationReportSpecSchema,
    MediationReportSpecDimensionFilter: MediationReportSpecDimensionFilterSchema,
    MediationReportSpecSortCondition: MediationReportSpecSortConditionSchema,
    NetworkReportSpec: NetworkReportSpecSchema,
    NetworkReportSpecDimensionFilter: NetworkReportSpecDimensionFilterSchema,
    NetworkReportSpecSortCondition: NetworkReportSpecSortConditionSchema,
    PublisherAccount: PublisherAccountSchema,
    ReportFooter: ReportFooterSchema,
    ReportHeader: ReportHeaderSchema,
    ReportRow: ReportRowSchema,
    ReportRowDimensionValue: ReportRowDimensionValueSchema,
    ReportRowMetricValue: ReportRowMetricValueSchema,
    ReportWarning: ReportWarningSchema,
    StringList: StringListSchema,
  })
  .get('/v1beta/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1betaModel.admobAccountsListQuery,
    response: { 200: 'ListPublisherAccountsResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Lists the AdMob publisher account that was most recently signed in to from the AdMob UI. For more information, see https://support.google.com/admob/answer/10243672.',
      operationId: 'admob.accounts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admob.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admob.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admob.report'],
          Oauth2c: ['https://www.googleapis.com/auth/admob.report'],
        },
      ],
    },
  })
  .get('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.admobAccountsGetParams,
    query: V1betaModel.admobAccountsGetQuery,
    response: { 200: 'PublisherAccount' },
    detail: {
      tags: ['accounts'],
      description: 'Gets information about the specified AdMob publisher account.',
      operationId: 'admob.accounts.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admob.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admob.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admob.report'],
          Oauth2c: ['https://www.googleapis.com/auth/admob.report'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/adSources', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.admobAccountsAdSourcesListParams,
    query: V1betaModel.admobAccountsAdSourcesListQuery,
    response: { 200: 'ListAdSourcesResponse' },
    detail: {
      tags: ['accounts'],
      description: 'List the ad sources.',
      operationId: 'admob.accounts.adSources.list',
    },
  })
  .get('/v1beta/:parent/adUnits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.admobAccountsAdUnitsListParams,
    query: V1betaModel.admobAccountsAdUnitsListQuery,
    response: { 200: 'ListAdUnitsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'List the ad units under the specified AdMob account.',
      operationId: 'admob.accounts.adUnits.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admob.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admob.readonly'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/apps', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.admobAccountsAppsListParams,
    query: V1betaModel.admobAccountsAppsListQuery,
    response: { 200: 'ListAppsResponse' },
    detail: {
      tags: ['accounts'],
      description: 'List the apps under the specified AdMob account.',
      operationId: 'admob.accounts.apps.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admob.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admob.readonly'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/mediationReport:generate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.admobAccountsMediationReportGenerateParams,
    query: V1betaModel.admobAccountsMediationReportGenerateQuery,
    body: 'GenerateMediationReportRequest',
    response: { 200: 'GenerateMediationReportResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Generates an AdMob mediation report based on the provided report specification. Returns result of a server-side streaming RPC. The result is returned in a sequence of responses.',
      operationId: 'admob.accounts.mediationReport.generate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admob.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admob.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admob.report'],
          Oauth2c: ['https://www.googleapis.com/auth/admob.report'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/networkReport:generate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.admobAccountsNetworkReportGenerateParams,
    query: V1betaModel.admobAccountsNetworkReportGenerateQuery,
    body: 'GenerateNetworkReportRequest',
    response: { 200: 'GenerateNetworkReportResponse' },
    detail: {
      tags: ['accounts'],
      description:
        'Generates an AdMob Network report based on the provided report specification. Returns result of a server-side streaming RPC. The result is returned in a sequence of responses.',
      operationId: 'admob.accounts.networkReport.generate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/admob.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/admob.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/admob.report'],
          Oauth2c: ['https://www.googleapis.com/auth/admob.report'],
        },
      ],
    },
  })
