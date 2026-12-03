import { Elysia } from 'elysia'
import {
  CdrGetSyncUsageReportResponseSchema,
  CdrUsageReportResponseSchema,
  DownlinkDataSchema,
  ExternalWdrDetailRecordDtoSchema,
  ExternalWdrGetDetailResponseSchema,
  FilterSchema,
  MdrDeleteDetailReportResponseSchema,
  MdrDeleteUsageReportsResponseSchema,
  MdrDetailReportResponseSchema,
  MdrDetailResponseSchema,
  MdrGetDetailReportByIdResponseSchema,
  MdrGetDetailReportResponseSchema,
  MdrGetDetailResponseSchema,
  MdrGetSyncUsageReportResponseSchema,
  MdrGetUsageReportsByIdResponseSchema,
  MdrGetUsageReportsResponseSchema,
  MdrPostDetailReportRequestSchema,
  MdrPostDetailReportResponseSchema,
  MdrPostUsageReportsResponseSchema,
  MdrUsageRecordSchema,
  MdrUsageReportResponseSchema,
  PaginationMetaSchema,
  UplinkDataSchema,
  WirelessCostSchema,
  WirelessRateSchema,
} from '../../components/schemas'
import { ReportsModel } from './model'

export const reports = new Elysia()
  .model({
    CdrGetSyncUsageReportResponse: CdrGetSyncUsageReportResponseSchema,
    CdrUsageReportResponse: CdrUsageReportResponseSchema,
    DownlinkData: DownlinkDataSchema,
    ExternalWdrDetailRecordDto: ExternalWdrDetailRecordDtoSchema,
    ExternalWdrGetDetailResponse: ExternalWdrGetDetailResponseSchema,
    Filter: FilterSchema,
    MdrDeleteDetailReportResponse: MdrDeleteDetailReportResponseSchema,
    MdrDeleteUsageReportsResponse: MdrDeleteUsageReportsResponseSchema,
    MdrDetailReportResponse: MdrDetailReportResponseSchema,
    MdrDetailResponse: MdrDetailResponseSchema,
    MdrGetDetailReportByIdResponse: MdrGetDetailReportByIdResponseSchema,
    MdrGetDetailReportResponse: MdrGetDetailReportResponseSchema,
    MdrGetDetailResponse: MdrGetDetailResponseSchema,
    MdrGetSyncUsageReportResponse: MdrGetSyncUsageReportResponseSchema,
    MdrGetUsageReportsByIdResponse: MdrGetUsageReportsByIdResponseSchema,
    MdrGetUsageReportsResponse: MdrGetUsageReportsResponseSchema,
    MdrPostDetailReportRequest: MdrPostDetailReportRequestSchema,
    MdrPostDetailReportResponse: MdrPostDetailReportResponseSchema,
    MdrPostUsageReportsResponse: MdrPostUsageReportsResponseSchema,
    MdrUsageRecord: MdrUsageRecordSchema,
    MdrUsageReportResponse: MdrUsageReportResponseSchema,
    PaginationMeta: PaginationMetaSchema,
    UplinkData: UplinkDataSchema,
    WirelessCost: WirelessCostSchema,
    WirelessRate: WirelessRateSchema,
  })
  .get('/reports/batch_mdr_reports', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.getCdrRequestsQuery,
    response: { 200: 'MdrGetDetailReportResponse' },
    detail: {
      tags: ['MDR Detail Reports'],
      description:
        'Fetch all previous requests for messaging detail reports. Messaging detail reports are reports for pulling all messaging records. ',
      operationId: 'getCdrRequests',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/reports/batch_mdr_reports', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MdrPostDetailReportRequest',
    response: { 200: 'MdrPostDetailReportResponse' },
    detail: {
      tags: ['MDR Detail Reports'],
      description:
        'Submit a request for new messaging detail report. Messaging detail report pulls all raw messaging data according to defined filters.',
      operationId: 'submitMdrRequest',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/reports/batch_mdr_reports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportsModel.getMdrRequestParams,
    response: { 200: 'MdrGetDetailReportByIdResponse' },
    detail: {
      tags: ['MDR Detail Reports'],
      description: 'Fetch single messaging detail report by id.',
      operationId: 'getMdrRequest',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/reports/batch_mdr_reports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportsModel.deleteMdrRequestParams,
    response: { 200: 'MdrDeleteDetailReportResponse' },
    detail: {
      tags: ['MDR Detail Reports'],
      description: 'Delete generated messaging detail report by id',
      operationId: 'deleteMdrRequest',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/reports/cdr_usage_reports/sync', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.getUsageReportSyncQuery,
    response: { 200: 'CdrGetSyncUsageReportResponse' },
    detail: {
      tags: ['CDR Usage Reports'],
      description:
        'Generate and fetch voice usage report synchronously. This endpoint will both generate and fetch the voice report over a specified time period. No polling is necessary but the response may take up to a couple of minutes. ',
      operationId: 'getUsageReportSync',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/reports/mdr_usage_reports', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.getUsageReportsQuery,
    response: { 200: 'MdrGetUsageReportsResponse' },
    detail: {
      tags: ['MDR Usage Reports'],
      description:
        'Fetch all messaging usage reports. Usage reports are aggregated messaging data for specified time period and breakdown',
      operationId: 'getUsageReports',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/reports/mdr_usage_reports', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MdrPostUsageReportsResponse' },
    detail: {
      tags: ['MDR Usage Reports'],
      description:
        'Submit request for new new messaging usage report. This endpoint will pull and aggregate messaging data in specified time period. ',
      operationId: 'submitUsageReport',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/reports/mdr_usage_reports/sync', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.getUsageReportSync_1Query,
    response: { 200: 'MdrGetSyncUsageReportResponse' },
    detail: {
      tags: ['MDR Usage Reports'],
      description:
        'Generate and fetch messaging usage report synchronously. This endpoint will both generate and fetch the messaging report over a specified time period. No polling is necessary but the response may take up to a couple of minutes. ',
      operationId: 'getUsageReportSync_1',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/reports/mdr_usage_reports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportsModel.getUsageReportParams,
    response: { 200: 'MdrGetUsageReportsByIdResponse' },
    detail: {
      tags: ['MDR Usage Reports'],
      description: 'Fetch a single messaging usage report by id',
      operationId: 'getUsageReport',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/reports/mdr_usage_reports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ReportsModel.deleteUsageReportParams,
    response: { 200: 'MdrDeleteUsageReportsResponse' },
    detail: {
      tags: ['MDR Usage Reports'],
      description: 'Delete messaging usage report by id',
      operationId: 'deleteUsageReport',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/reports/mdrs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.getReportsMdrsQuery,
    response: { 200: 'MdrGetDetailResponse' },
    detail: {
      tags: ['MDR Detail Reports'],
      description: 'Fetch all Mdr records ',
      operationId: 'getReportsMdrs',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/reports/wdrs', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.getPaginatedWdrsQuery,
    response: { 200: 'ExternalWdrGetDetailResponse' },
    detail: {
      tags: ['WDR Detail Reports'],
      description: 'Fetch all Wdr records ',
      operationId: 'getPaginatedWdrs',
    },
  })
