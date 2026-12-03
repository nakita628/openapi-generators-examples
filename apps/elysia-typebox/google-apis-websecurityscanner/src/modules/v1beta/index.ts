import { Elysia } from 'elysia'
import {
  AuthenticationSchema,
  CrawledUrlSchema,
  CustomAccountSchema,
  EmptySchema,
  FindingSchema,
  FindingTypeStatsSchema,
  FormSchema,
  GoogleAccountSchema,
  HeaderSchema,
  IapCredentialSchema,
  IapTestServiceAccountInfoSchema,
  ListCrawledUrlsResponseSchema,
  ListFindingTypeStatsResponseSchema,
  ListFindingsResponseSchema,
  ListScanConfigsResponseSchema,
  ListScanRunsResponseSchema,
  OutdatedLibrarySchema,
  ScanConfigSchema,
  ScanConfigErrorSchema,
  ScanRunSchema,
  ScanRunErrorTraceSchema,
  ScanRunWarningTraceSchema,
  ScheduleSchema,
  ViolatingResourceSchema,
  VulnerableHeadersSchema,
  VulnerableParametersSchema,
  XssSchema,
  XxeSchema,
} from '../../components/schemas'
import { V1betaModel } from './model'

export const v1beta = new Elysia()
  .model({
    Authentication: AuthenticationSchema,
    CrawledUrl: CrawledUrlSchema,
    CustomAccount: CustomAccountSchema,
    Empty: EmptySchema,
    Finding: FindingSchema,
    FindingTypeStats: FindingTypeStatsSchema,
    Form: FormSchema,
    GoogleAccount: GoogleAccountSchema,
    Header: HeaderSchema,
    IapCredential: IapCredentialSchema,
    IapTestServiceAccountInfo: IapTestServiceAccountInfoSchema,
    ListCrawledUrlsResponse: ListCrawledUrlsResponseSchema,
    ListFindingTypeStatsResponse: ListFindingTypeStatsResponseSchema,
    ListFindingsResponse: ListFindingsResponseSchema,
    ListScanConfigsResponse: ListScanConfigsResponseSchema,
    ListScanRunsResponse: ListScanRunsResponseSchema,
    OutdatedLibrary: OutdatedLibrarySchema,
    ScanConfig: ScanConfigSchema,
    ScanConfigError: ScanConfigErrorSchema,
    ScanRun: ScanRunSchema,
    ScanRunErrorTrace: ScanRunErrorTraceSchema,
    ScanRunWarningTrace: ScanRunWarningTraceSchema,
    Schedule: ScheduleSchema,
    ViolatingResource: ViolatingResourceSchema,
    VulnerableHeaders: VulnerableHeadersSchema,
    VulnerableParameters: VulnerableParametersSchema,
    Xss: XssSchema,
    Xxe: XxeSchema,
  })
  .get('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.websecurityscannerProjectsScanConfigsScanRunsFindingsGetParams,
    query: V1betaModel.websecurityscannerProjectsScanConfigsScanRunsFindingsGetQuery,
    response: { 200: 'Finding' },
    detail: {
      tags: ['projects'],
      description: 'Gets a Finding.',
      operationId: 'websecurityscanner.projects.scanConfigs.scanRuns.findings.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.websecurityscannerProjectsScanConfigsDeleteParams,
    query: V1betaModel.websecurityscannerProjectsScanConfigsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes an existing ScanConfig and its child resources.',
      operationId: 'websecurityscanner.projects.scanConfigs.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.websecurityscannerProjectsScanConfigsPatchParams,
    query: V1betaModel.websecurityscannerProjectsScanConfigsPatchQuery,
    body: 'ScanConfig',
    response: { 200: 'ScanConfig' },
    detail: {
      tags: ['projects'],
      description: 'Updates a ScanConfig. This method support partial update of a ScanConfig.',
      operationId: 'websecurityscanner.projects.scanConfigs.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/crawledUrls', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.websecurityscannerProjectsScanConfigsScanRunsCrawledUrlsListParams,
    query: V1betaModel.websecurityscannerProjectsScanConfigsScanRunsCrawledUrlsListQuery,
    response: { 200: 'ListCrawledUrlsResponse' },
    detail: {
      tags: ['projects'],
      description: 'List CrawledUrls under a given ScanRun.',
      operationId: 'websecurityscanner.projects.scanConfigs.scanRuns.crawledUrls.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/findingTypeStats', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.websecurityscannerProjectsScanConfigsScanRunsFindingTypeStatsListParams,
    query: V1betaModel.websecurityscannerProjectsScanConfigsScanRunsFindingTypeStatsListQuery,
    response: { 200: 'ListFindingTypeStatsResponse' },
    detail: {
      tags: ['projects'],
      description: 'List all FindingTypeStats under a given ScanRun.',
      operationId: 'websecurityscanner.projects.scanConfigs.scanRuns.findingTypeStats.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/findings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.websecurityscannerProjectsScanConfigsScanRunsFindingsListParams,
    query: V1betaModel.websecurityscannerProjectsScanConfigsScanRunsFindingsListQuery,
    response: { 200: 'ListFindingsResponse' },
    detail: {
      tags: ['projects'],
      description: 'List Findings under a given ScanRun.',
      operationId: 'websecurityscanner.projects.scanConfigs.scanRuns.findings.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/scanConfigs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.websecurityscannerProjectsScanConfigsListParams,
    query: V1betaModel.websecurityscannerProjectsScanConfigsListQuery,
    response: { 200: 'ListScanConfigsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists ScanConfigs under a given project.',
      operationId: 'websecurityscanner.projects.scanConfigs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta/:parent/scanConfigs', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.websecurityscannerProjectsScanConfigsCreateParams,
    query: V1betaModel.websecurityscannerProjectsScanConfigsCreateQuery,
    body: 'ScanConfig',
    response: { 200: 'ScanConfig' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new ScanConfig.',
      operationId: 'websecurityscanner.projects.scanConfigs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta/:parent/scanRuns', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1betaModel.websecurityscannerProjectsScanConfigsScanRunsListParams,
    query: V1betaModel.websecurityscannerProjectsScanConfigsScanRunsListQuery,
    response: { 200: 'ListScanRunsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists ScanRuns under a given ScanConfig, in descending order of ScanRun stop time.',
      operationId: 'websecurityscanner.projects.scanConfigs.scanRuns.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
